export const metrics = [
  { label: 'Page Views',  value: '142,308', delta: '+12.4%', trend: 'up'   },
  { label: 'Visitors',    value: '38,921',  delta: '+8.1%',  trend: 'up'   },
  { label: 'Orders',      value: '4,217',   delta: '+5.3%',  trend: 'up'   },
  { label: 'Revenue',     value: 'R842K',   delta: '-2.1%',  trend: 'down' },
  { label: 'Conv. Rate',  value: '10.8%',   delta: '+0.6%',  trend: 'up'   },
]

const buildDays = () =>
  Array.from({ length: 30 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 29 + i)
    return d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })
  })

export const revenueData = {
  labels:  buildDays(),
  revenue: [22,28,25,31,27,35,30,40,38,42,36,44,41,48,45,52,49,55,51,58,54,60,56,63,59,66,62,68,65,70],
  target:  [30,30,32,32,34,34,36,36,38,38,40,40,42,42,44,44,46,46,48,48,50,50,52,52,54,54,56,56,58,60],
}

export const sourceData = {
  labels: ['Organic', 'Paid', 'Social', 'Direct'],
  values: [38, 27, 20, 15],
  colors: ['#185FA5', '#0F6E56', '#993C1D', '#73726c'],
}

export const pagesData = {
  labels: ['/home', '/products', '/about', '/checkout', '/blog'],
  values: [12400, 8950, 6230, 5180, 3760],
}

export const activityFeed = [
  { icon: '🛒', text: 'New order #4892 — R1,240',       time: 'Just now'   },
  { icon: '👤', text: 'New signup: lerato@gmail.com',   time: '2 min ago'  },
  { icon: '💳', text: 'Payment received — R3,800',      time: '5 min ago'  },
  { icon: '📦', text: 'Order #4891 shipped',            time: '12 min ago' },
  { icon: '⚠️', text: 'Low stock: Blue Hoodie (3 left)', time: '18 min ago' },
]