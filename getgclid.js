<script>
  function getParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
  }

  const gclid = getParam('gclid');
  if (gclid) {
    const gclidField = document.getElementById('gclidField');
    if (gclidField) gclidField.value = gclid;

    // Optional: also store in localStorage for use on later pages
    localStorage.setItem('gclid', gclid);
  } else {
    // If no gclid in URL, check localStorage
    const storedGclid = localStorage.getItem('gclid');
    if (storedGclid) {
      const gclidField = document.getElementById('gclidField');
      if (gclidField) gclidField.value = storedGclid;
    }
  }
</script>
