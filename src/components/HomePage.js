import React from 'react';

const quickLinks = [
  { title: 'Get started', description: 'Read our getting started guide to get the most out of your subscription.', href: '#' },
  { title: 'Community', description: 'Join the conversation on our exclusive community on Slack for subscribers.', href: '#' },
  { title: 'Visit website', description: 'Keep up with our latest content on our website.', href: '#' },
];

const posts = [
  { date: 'Apr 18, 2024', title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund', excerpt: 'We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions...', href: '#' },
  { date: 'Apr 05, 2024', title: 'Craftsman Automation: Poised for Growth Amid Temporary Headwinds', excerpt: 'Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds...', href: '#' },
  { date: 'Apr 03, 2024', title: 'The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review', excerpt: "FY24 brought us a 42% gain in our Focused portfolio, gently outperforming the Nifty's 29%. It has been a bit of a rollercoaster...", href: '#' },
  { date: 'Mar 27, 2024', title: 'A Small CAD for India, Yet Again', excerpt: "India's Current Account Deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back...", href: '#' },
  { date: 'Mar 25, 2024', title: 'Poonawalla Fincorp: One right step at a time', excerpt: 'There are some winning patterns in investing that keep repeating. One such pattern is when a big company buys a struggling company...', href: '#' },
  { date: 'Mar 18, 2024', title: 'CM Focused: Reducing our allocation to smallcaps & increasing cash', excerpt: 'In the last few days, we have seen increased volatility in the mid and small-cap segments, including restrictions on inflows...', href: '#' },
];

export default function HomePage() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Home</h1>
      </header>

      <section className="cards-grid">
        {quickLinks.map((card) => (
          <div className="card" key={card.title}>
            <div className="card-title-row">
              <div className="card-title">{card.title}</div>
              <span className="card-icon">↗</span>
            </div>
            <p className="card-desc">{card.description}</p>
          </div>
        ))}
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Latest Posts</h2>
        </div>
        <div className="posts-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.title}>
              <div className="post-date">{post.date}</div>
              <div className="post-title">{post.title}</div>
              <p className="post-excerpt">{post.excerpt}</p>
              <a className="read-link" href={post.href}>
                Read full post
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
