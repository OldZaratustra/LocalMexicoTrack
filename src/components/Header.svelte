<script>
  export let title = "My Svelte App";
</script>

<header>
  <h1>{title}</h1>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </nav>
</header>

<style>
  header {
    background-color: #f8f9fa;
    padding: 1rem;
    text-align: center;
  }
  nav ul {
    list-style: none;
    padding: 0;
  }
  nav li {
    display: inline;
    margin: 0 1rem;
  }
  nav a {
    text-decoration: none;
    color: #007bff;
  }
  nav a:hover {
    text-decoration: underline;
  }
</style>