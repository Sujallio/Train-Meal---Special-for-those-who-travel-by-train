/**
 * Earnings Controller
 * Handles restaurant earnings and payouts
 */

const getEarnings = (req, res) => {
  const { restaurantId, period } = req.query;

  const generateDailyData = (days) => {
    const data = [];
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toISOString().split('T')[0],
        orders: Math.floor(Math.random() * 30) + 10,
        revenue: Math.floor(Math.random() * 8000) + 2000,
        tips: Math.floor(Math.random() * 500) + 50
      });
    }
    return data;
  };

  const periodDays = period === 'weekly' ? 7 : period === 'monthly' ? 30 : period === 'yearly' ? 365 : 1;

  res.status(200).json({
    status: 'success',
    data: {
      restaurantId: restaurantId || 'rest_001',
      period: period || 'daily',
      summary: {
        totalEarnings: 68500,
        totalOrders: 485,
        averageOrderValue: 141,
        pendingPayout: 12500,
        lastPayout: 25000,
        lastPayoutDate: '2024-12-01',
        commission: 15,
        netEarnings: 58225,
        todayEarnings: 3840,
        todayOrders: 24,
        weeklyEarnings: 22680,
        monthlyEarnings: 68500
      },
      dailyData: generateDailyData(periodDays),
      topItems: [
        { name: 'Biryani', orders: 145, revenue: 36250 },
        { name: 'Butter Chicken', orders: 120, revenue: 38400 },
        { name: 'Paneer Tikka', orders: 98, revenue: 27440 },
        { name: 'Dal Makhani', orders: 82, revenue: 14760 },
        { name: 'Naan', orders: 200, revenue: 10000 }
      ]
    }
  });
};

const getPayoutHistory = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: [
      {
        id: 'payout_001',
        amount: 25000,
        date: '2024-12-01',
        status: 'completed',
        method: 'Bank Transfer',
        reference: 'TXN_2024120100001'
      },
      {
        id: 'payout_002',
        amount: 18000,
        date: '2024-11-15',
        status: 'completed',
        method: 'Bank Transfer',
        reference: 'TXN_2024111500001'
      },
      {
        id: 'payout_003',
        amount: 22000,
        date: '2024-11-01',
        status: 'completed',
        method: 'Bank Transfer',
        reference: 'TXN_2024110100001'
      }
    ]
  });
};

const requestPayout = (req, res) => {
  const { amount } = req.body;

  res.status(200).json({
    status: 'success',
    message: 'Payout request submitted successfully',
    data: {
      id: 'payout_' + Date.now(),
      amount: amount || 12500,
      status: 'pending',
      estimatedDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      method: 'Bank Transfer'
    }
  });
};

const getTaxDetails = (req, res) => {
  res.status(200).json({
    status: 'success',
    data: {
      gstNumber: 'GSTIN1234567890',
      panNumber: 'ABCDE1234F',
      totalTaxCollected: 12330,
      totalTaxPaid: 10280,
      pendingTax: 2050,
      taxBreakdown: [
        { month: 'December 2024', collected: 4110, paid: 4110, status: 'paid' },
        { month: 'November 2024', collected: 3850, paid: 3850, status: 'paid' },
        { month: 'October 2024', collected: 4370, paid: 2320, status: 'partial' }
      ]
    }
  });
};

const getEarningsTrends = (req, res) => {
  const { days } = req.query;
  const numDays = parseInt(days) || 30;

  const trends = [];
  const now = new Date();
  for (let i = numDays - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    trends.push({
      date: date.toISOString().split('T')[0],
      earnings: Math.floor(Math.random() * 5000) + 1500,
      orders: Math.floor(Math.random() * 25) + 5
    });
  }

  res.status(200).json({
    status: 'success',
    data: trends
  });
};

module.exports = {
  getEarnings,
  getPayoutHistory,
  requestPayout,
  getTaxDetails,
  getEarningsTrends
};
