document.querySelectorAll('details').forEach(detail => {
  detail.addEventListener('toggle', e => {
    if (detail.open) {
      document.querySelectorAll('details').forEach(other => {
        if (other !== detail) other.open = false;
      });
    }
  });
});
