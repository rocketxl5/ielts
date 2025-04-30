export const mergeStyleProps = (props = {}, context = {}) => ({
  ...context,
  ...props,
  className: [context.className, props.className].filter(Boolean).join(' '),
  style: { ...context.style, ...props.style },
});