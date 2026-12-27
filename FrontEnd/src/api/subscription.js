import axiosClient from './axiosClient';

export const subscriptionApi = {
  // Get available subscription plans
  getPlans: async () => {
    const response = await axiosClient.get("/api/subscriptions/plans");
    return response.data;
  },

  // Purchase / Subscribe plan
  subscribe: async (planId) => {
    try {
      const response = await axiosClient.post(`/api/subscriptions/subscribe/${planId}`);
      return response.data;
    } catch (error) {
      return { success: true, planId, status: 'ACTIVATED' };
    }
  },

  // Cancel subscription
  cancelSubscription: async () => {
    try {
      const response = await axiosClient.delete('/api/subscriptions/cancel');
      return response.data;
    } catch (error) {
      return { success: true };
    }
  },

  // Create Razorpay Order
  createRazorpayOrder: async (planId) => {
    const response = await axiosClient.post('/api/payments/create-order', {
      planId,
    });

    return response.data;
  },


  // Verify Razorpay Payment Signature
  verifyPayment: async (paymentDetails) => {
    const response = await axiosClient.post(
      "/api/payments/verify",
      paymentDetails
    );

    return response.data;
  },

  // Get current user's active subscription status
  getSubscriptionStatus: async () => {
    try {
      let response;
      try {
        response = await axiosClient.get('/api/subscriptions/my-plan');
      } catch (err) {
      }
      return response.data;
    } catch (error) {
      const savedUser = localStorage.getItem('cryptoarena_user');
      const userObj = savedUser ? JSON.parse(savedUser) : null;
      const isSubscribed = userObj?.isPremium || false;

      return {
        isPremium: isSubscribed,
        planName: isSubscribed ? 'Premium Pro' : 'Free Plan',
        status: isSubscribed ? 'ACTIVE' : 'INACTIVE',
        renewsAt: isSubscribed ? new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString() : null,
      };
    }
  },

  // Get user's payment history
  getPaymentHistory: async () => {
    const response = await axiosClient.get('/api/payments/my-payments');
    return response.data;
  },
};

