// Vercel serverless function — handles Stripe webhooks
// Updates subscription_plan in Supabase when payment succeeds/fails
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Use service role key here (set in Vercel env vars, never in frontend)
const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export const config = { api: { bodyParser: false } };

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawBody = await getRawBody(req);
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature error:', err.message);
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  const PREMIUM_PRICE_ID = process.env.VITE_STRIPE_PREMIUM_PRICE_ID;
  const COACH_PRICE_ID = process.env.VITE_STRIPE_COACH_PRICE_ID;

  const getPlanFromPriceId = (priceId) => {
    if (priceId === PREMIUM_PRICE_ID) return 'premium';
    if (priceId === COACH_PRICE_ID) return 'coach';
    return 'free';
  };

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const userId = session.metadata?.supabase_user_id;
        const planId = session.metadata?.plan_id;
        if (userId && planId) {
          await supabase.from('users').update({
            subscription_plan: planId,
            stripe_customer_id: session.customer,
            stripe_subscription_id: session.subscription,
          }).eq('id', userId);
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object;
        const userId = subscription.metadata?.supabase_user_id;
        const priceId = subscription.items.data[0]?.price?.id;
        const plan = getPlanFromPriceId(priceId);
        const isActive = ['active', 'trialing'].includes(subscription.status);
        if (userId) {
          await supabase.from('users').update({
            subscription_plan: isActive ? plan : 'free',
            stripe_subscription_id: subscription.id,
          }).eq('id', userId);
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        const userId = subscription.metadata?.supabase_user_id;
        if (userId) {
          await supabase.from('users').update({
            subscription_plan: 'free',
            stripe_subscription_id: null,
          }).eq('id', userId);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return res.status(500).json({ error: error.message });
  }
}
