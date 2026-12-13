---
layout: about
title: About
permalink: /
subtitle: Incoming Assistant Professor, Yonsei University
profile:
  align: right
  image: jungpyo-lee-portrait.webp
  image_circular: false
selected_papers: false
social: true
announcements:
  enabled: false
latest_posts:
  enabled: false
---

{% assign lab_name = "Robotics and Intelligence Lab (RIL)" %}
I’m joining the School of Electrical and Electronic Engineering at Yonsei University, where I’m starting the {% if site.lab_url %}[{{ lab_name }}]({{ site.lab_url }}/){% else %}{{ lab_name }}{% endif %}. I study how robots use touch to handle objects and how wearable devices can help people grasp and manipulate them.

I began my research career working on neural interfaces at Yonsei and KIST. I earned my Ph.D. in Mechanical Engineering at UC Berkeley in 2024 and continued as a postdoctoral scholar in the [Embodied Dexterity Group](https://edg.berkeley.edu/).

{% if site.lab_url %}
For current projects and opportunities, visit [RIL Research]({{ site.lab_url }}/research/) or [Join the lab]({{ site.lab_url }}/join/).
{% endif %}

<details class="speaker-bio mb-4">
  <summary>Speaker bio</summary>
  <p class="mt-2">Jungpyo Lee is an incoming assistant professor in the School of Electrical and Electronic Engineering at Yonsei University. His research spans robotic manipulation, tactile sensing, and human augmentation. He received his Ph.D. in Mechanical Engineering from UC Berkeley in 2024 and continued there as a postdoctoral scholar in the Embodied Dexterity Group. He holds B.S. and M.S. degrees in Mechanical Engineering from Yonsei University.</p>
  <button type="button" id="copy-bio" aria-live="polite">Copy bio</button>
</details>

<script>
  const copy = document.getElementById('copy-bio');
  copy.addEventListener('click', async () => {
    const bio = copy.parentElement.querySelector('p');
    try {
      await navigator.clipboard.writeText(bio.textContent.trim());
      copy.textContent = 'Copied';
    } catch {
      window.getSelection().selectAllChildren(bio);
      copy.textContent = 'Text selected';
    }
    window.setTimeout(() => { copy.textContent = 'Copy bio'; }, 2000);
  });
</script>
