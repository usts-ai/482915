const React = require('react');

const stripMotionProps = (props) => {
  const omit = new Set([
    'whileHover',
    'whileTap',
    'whileInView',
    'initial',
    'animate',
    'exit',
    'variants',
    'transition',
    'viewport',
    'layout',
    'layoutId',
  ]);
  const next = {};
  Object.keys(props).forEach((k) => {
    if (!omit.has(k)) next[k] = props[k];
  });
  return next;
};

const createMotion = (Tag) =>
  React.forwardRef(function MotionStub(props, ref) {
    const clean = stripMotionProps(props);
    return React.createElement(
      Tag,
      { ...clean, ref: ref || undefined },
      props.children
    );
  });

const tags = [
  'header',
  'footer',
  'div',
  'section',
  'a',
  'button',
  'span',
  'p',
  'h1',
  'h2',
  'h3',
  'article',
  'img',
  'blockquote',
  'path',
  'circle',
  'svg',
  'ul',
  'li',
];

const motion = {};
tags.forEach((t) => {
  motion[t] = createMotion(t);
});

module.exports = {
  motion,
  AnimatePresence: ({ children }) =>
    React.createElement(React.Fragment, null, children),
  useScroll: () => ({
    scrollYProgress: {
      get: () => 0,
      on: () => () => {},
    },
  }),
  useTransform: (_progress, _input, range) =>
    Array.isArray(range) && range.length ? range[0] : 0,
  useReducedMotion: () => false,
};
