import { initContactForm } from './contactForm';
import { initCounters } from './counters';
import { initCursor } from './cursor';
import { initNavbar } from './navbar';
import { initReveal } from './reveal';

[initNavbar, initReveal, initCounters, initCursor, initContactForm].forEach((init) => init());
