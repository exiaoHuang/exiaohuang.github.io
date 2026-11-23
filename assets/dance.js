for (const link of document.querySelectorAll(".video-start")) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const player = document.createElement("iframe");
    player.className = "video";
    player.title = link.getAttribute("aria-label");
    player.src = `https://www.youtube.com/embed/${link.dataset.video}?autoplay=1&playsinline=1&rel=0`;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
    player.allowFullscreen = true;
    link.replaceWith(player);
    player.focus();
  });
}
