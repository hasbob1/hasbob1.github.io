// All page content lives here. Edit this file to update the site.
export const profile = {
  brand: ['HAS', 'BOB'], nickname: 'HASBOB', name: 'Hassan Abdelmajeed',
  roles: 'Graphic Designer · Video Editor · Software & AI Engineer',
  since: 2020, totalFollowers: 200,
};

export const contact = {
  // Paste a form service URL (e.g. Formspree) to receive messages by email.
  formEndpoint: 'https://formspree.io/f/mgayrvqo',
  // Used when formEndpoint is empty: the message is copied, then this chat opens.
  dmUrl: 'https://ig.me/m/hasbob_1',
};

export const nav = ['services', 'about', 'social', 'contact'];

export const socials = [
  { platform: 'Instagram', handle: '@hasbob_1', url: 'instagram.com/hasbob_1', followers: 110 },
  { platform: 'TikTok', handle: '@hasbob_', url: 'tiktok.com/@hasbob_', followers: 105 },
  { platform: 'Threads', handle: '@hasbob_1', url: 'threads.com/@hasbob_1', followers: 20 },
];

export const services = [
  { icon: '🎨', title: 'Graphic Design',
    desc: 'From bold brand identities to scroll-stopping visuals — I craft designs that speak before words do. Every pixel has a purpose.',
    tags: ['Logo Design', 'Brand Identity', 'Social Media Graphics', 'Posters', 'Thumbnails'] },
  { icon: '🎬', title: 'Video Editing',
    desc: 'Cinematic cuts, seamless transitions, and motion graphics that keep viewers locked in. I turn raw footage into stories that convert.',
    tags: ['Reels & Shorts', 'YouTube Videos', 'Motion Graphics', 'Color Grading', 'VFX'] },
  { icon: '🤖', title: 'Software & AI Engineering',
    desc: 'Building intelligent digital products powered by AI. From custom tools to full-stack applications — tech that actually works for you.',
    tags: ['AI Integration', 'Web Development', 'Automation', 'Custom Tools', 'Consulting'] },
];

export const marquee = ['Graphic Design', 'Video Editing', 'Software Engineering', 'AI Solutions', 'Brand Identity', 'Content Creation', 'Motion Graphics', 'Social Media'];
export const footerMarquee = [profile.nickname, profile.name, 'Design · Video · Code', '200K+ Followers', 'Available Worldwide'];

export const budgets = ['Under $500', '$500 – $1,000', '$1,000 – $3,000', '$3,000 – $5,000', '$5,000+'];
export const serviceOptions = [...services.map((s) => s.title), 'Brand Identity Package', 'Content Creation', 'Multiple Services'];
