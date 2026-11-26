document.addEventListener("DOMContentLoaded", () => {
  // Select all elements with the attribute 'data-animation'
  const elements = document.querySelectorAll("[data-animation]");

  // Iterate over each element
  elements.forEach((element) => {
    // Get the type of animation from the data attribute
    const animationType = element.dataset.animation;

    // Get the duration of the animation, defaulting to 1000ms if not set
    const animationDuration = element.dataset.animationDuration
      ? element.dataset.animationDuration
      : "1000";

    // Get the delay before the animation starts, defaulting to 0ms if not set
    const animationDelay = element.dataset.animationDelay
      ? element.dataset.animationDelay
      : "0";

    // Get the offset for triggering the animation, defaulting to 0px if not set
    const animationOffset = element.dataset.animationOffset
      ? `${element.dataset.animationOffset}px`
      : "0px";

    // Create an IntersectionObserver to observe when the element is in the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        // Iterate over each entry (element being observed)
        entries.forEach((entry) => {
          // If the element is in the viewport
          if (entry.isIntersecting) {
            // Apply the animation style to the element
            entry.target.style.animation = `${animationType} ${animationDuration}ms ${animationDelay}ms ease-in-out forwards`;
            // Stop observing the element after the animation is applied
            observer.unobserve(entry.target);
          }
        });
      },
      {
        // Observer options: trigger as soon as the element is in the viewport (threshold: 0)
        // Apply root margin offset to determine when the animation should start
        threshold: 0,
        rootMargin: animationOffset,
      }
    );

    // Start observing the element
    observer.observe(element);
  });
});
