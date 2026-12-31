<script lang="ts">
  import '../app.css';
  import favicon from '#lib/assets/favicon.svg';
  import type { LayoutProps } from './$types';
  import GradientBar from '#lib/components/GradientBar.svelte';

  let { children, data }: LayoutProps = $props();
  $inspect(data).with(console.info);

  let title = $state('');

  $effect(() => {
    const pageTitle = data.title;
    let characterIndex = 0;
    title = '';
    
    const interval = setInterval(() => {
      characterIndex += 1;
      title = pageTitle.slice(0, characterIndex);
      if (characterIndex >= pageTitle.length) {
        clearInterval(interval);
      }
    }, 105);

    return () => clearInterval(interval);
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<main>
  <nav class="glow-border accent">
    <ul>
      {#each ['home', 'work', 'music', 'photography', 'writing'] as subpage}
        <li>
          {#if data.parentPage === subpage}
            {subpage}
          {:else}
            <a href="/{subpage === 'home' ? '' : subpage}">{subpage}</a>
          {/if}
        </li>
      {/each}
    </ul>
  </nav>
  <header class="glow-text">
    <div class="header-content">
      <div class="breadcrumbs">
        {#each data.breadcrumbs as crumb, i}
          <span>
            <a href="/{data.breadcrumbs.slice(0, i + 1).join('/')}">{crumb}</a>&nbsp;&gt;&nbsp;
          </span>
        {/each}
      </div>
      {#if title !== ''}
        {title}
      {:else}
        &nbsp;
      {/if}
    </div>
    <GradientBar />
  </header>
  <section>
    {@render children()}
  </section>
  <footer>
    <GradientBar />
    made with &lt;3 by <a href="https://github.com/huang0h" target="_blank">@huang0h</a> (that's me!)
  </footer>
</main>

<style>
  main {
    padding: 50px 120px 40px;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  nav {
    padding: 0px 16px;
    margin-bottom: 30px;

    flex-grow: 0;
    flex-shrink: 0;
  }

  nav > ul {
    padding-left: 0px;

    display: flex;
    flex-direction: row;
    justify-content: space-around;

    list-style-type: none;
  }

  nav > ul > li {
    text-align: center;
  }

  header {
    text-align: left;
    font-size: 36pt;
  }

  .breadcrumbs {
    margin-bottom: 10px;
    font-size: 12pt;
  }

  .header-content {
    padding: 0 24px;
  }

  section {
    flex-grow: 1;
    padding: 0 24px;
  }

  footer {
    padding: 16px;

    flex-grow: 0;
    flex-shrink: 0;

    text-align: center;
  }
</style>
