<script lang='ts'>
  interface GradientBarProps {
    initialOffset?: number;
  }

  let { initialOffset }: GradientBarProps = $props();
  let offset = $state(initialOffset ?? 0);
  const gradientVariables = ['--color-gradient-1', '--color-gradient-2', '--color-gradient-3', '--color-gradient-4']

  let gradientString = $derived.by(() => {
    const colorOffset = offset;
    const colorBreaks: [string, number][] = [];
    gradientVariables.forEach((v, i) => {
      let breakpoint = (i * 100) - (400 * colorOffset);
      if (breakpoint < -200) breakpoint += 400;
      colorBreaks.push([v, breakpoint]);
    });
    colorBreaks.sort((b1, b2) => b1[1] - b2[1]);
    const variableStrings = colorBreaks.map(([v, breakpoint]) => `var(${v}) ${breakpoint}%`).join(',');

    return `linear-gradient(90deg, ${variableStrings})`;
  })
</script>

<!-- debug slider to view gradients with offsets -->
<!-- <input type='range' min=0 max=1 step=0.01 bind:value={offset} />{offset} -->
<hr 
style="border-image-source: {gradientString};"
 />

<style>
  hr {
    margin: 20px 0px;
    
    border: 1px solid;
    border-image-slice: 1;
  }
</style>
