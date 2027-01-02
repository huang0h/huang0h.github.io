<script>
  import { goto } from "$app/navigation";

  const blocks = {
    work: 'professional experience stuff',
    music: 'I make music as The First Question. Also an aspiring DJ (nothing to show...yet)',
    photography: 'Collections of pictures I’ve taken and (heavily) edited',
    writing: 'Various thoughts, opinions, feelings, etc. crystallized into text',
  }
</script>

<p>I'm Avery, and I make things.</p>
<br />
<p>Here are some other things I make/do:</p>
<div class="subpage-sections">
  {#each Object.entries(blocks) as [subpage, description]}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="subpage-section glow-border" onclick={() => goto(`/${subpage}`)}>
      <header class="accent">{subpage}</header>
      <hr />
      <p>{description}</p>
    </div>
  {/each}
</div>

<style>
.subpage-sections {
  margin-top: 50px;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.subpage-section {
  width: 240px;
  height: 160px;
  padding-top: 12px;
  cursor: pointer;
}

.subpage-section:hover {
  background-color: rgb(from var(--color-accent) r g b / 0.2);
}

.subpage-section > header {
  text-align: center;
}

.subpage-section > p {
  padding: 0 12px;
  font-size: 10pt;
}

</style>
