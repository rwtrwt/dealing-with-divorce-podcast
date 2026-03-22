const episodes = [
  {
    number: 6,
    title: 'Holly Norman',
    role: 'Certified Divorce Real Estate Expert',
    date: 'March 2026',
    duration: '24:43',
    views: '3 views',
    href: 'https://www.youtube.com/watch?v=-NiI4-KPvnA',
    image: 'https://i.ytimg.com/vi/-NiI4-KPvnA/maxresdefault.jpg',
    summary:
      'A sharp conversation about what happens to the marital home, how housing decisions affect divorce outcomes, and why the right real-estate strategy can protect both peace of mind and long-term finances.'
  },
  {
    number: 5,
    title: 'Tara-Anne Canada',
    role: 'Attorney & Guardian Ad Litem',
    date: 'February 2026',
    duration: '31:17',
    views: '35 views',
    href: 'https://www.youtube.com/watch?v=mUr1b1YLNnU',
    image: 'https://i.ytimg.com/vi/mUr1b1YLNnU/maxresdefault.jpg',
    summary:
      'A deep dive into how guardian ad litems evaluate parents, children, credibility, and high-conflict custody situations—plus the mistakes that most damage a parent’s case.'
  },
  {
    number: 4,
    title: 'Vanessa Sykes',
    role: 'Attorney & Guardian Ad Litem',
    date: 'April 2025',
    duration: '32:34',
    views: '9 views',
    href: 'https://www.youtube.com/watch?v=pneF8EEGsLs',
    image: 'https://i.ytimg.com/vi/pneF8EEGsLs/maxresdefault.jpg',
    summary:
      'A foundational episode explaining what a GAL does, what parents misunderstand about the process, and how judges use GAL recommendations in contested custody cases.'
  },
  {
    number: 3,
    title: 'Jennifer Pinson-Harvey',
    role: 'Mediator',
    date: 'March 2025',
    duration: '28:35',
    views: '18 views',
    href: 'https://www.youtube.com/watch?v=hKS6MpCCWqw',
    image: 'https://i.ytimg.com/vi/hKS6MpCCWqw/maxresdefault.jpg',
    summary:
      'This episode reframes divorce as a process that can be managed with less friction, lower cost, and better outcomes when mediation is used appropriately.'
  },
  {
    number: 2,
    title: 'Judge Warren Davis',
    role: 'Judge',
    date: 'February 2025',
    duration: '1:26:32',
    views: '40 views',
    href: 'https://www.youtube.com/watch?v=uEstJpgSquc',
    image: 'https://i.ytimg.com/vi/uEstJpgSquc/maxresdefault.jpg',
    summary:
      'A long-form authority piece covering judicial perspective, courtroom realities, and the kind of clarity people wish they had before stepping into the legal system.'
  },
  {
    number: 1,
    title: 'Tony Taylor',
    role: 'Divorce Attorney',
    date: 'January 2025',
    duration: '48:56',
    views: '34 views',
    href: 'https://www.youtube.com/watch?v=ouhCmFcCY2w',
    image: 'https://i.ytimg.com/vi/ouhCmFcCY2w/maxresdefault.jpg',
    summary:
      'The opening statement for the show: experienced, local, trust-building, and focused on helping people make strong decisions during divorce.'
  }
];

const episodeGrid = document.getElementById('episode-grid');

episodeGrid.innerHTML = episodes
  .map(
    (episode) => `
      <article class="episode-card">
        <img src="${episode.image}" alt="Episode ${episode.number} thumbnail featuring ${episode.title}" loading="lazy" />
        <div class="episode-content">
          <div class="episode-meta">
            <span>Episode ${episode.number}</span>
            <span>${episode.role}</span>
            <span>${episode.duration}</span>
          </div>
          <h3>${episode.title}</h3>
          <p>${episode.summary}</p>
          <div class="episode-footer">
            <span class="kicker">${episode.date} · ${episode.views}</span>
            <a href="${episode.href}" target="_blank" rel="noreferrer">Watch Episode</a>
          </div>
        </div>
      </article>
    `
  )
  .join('');
