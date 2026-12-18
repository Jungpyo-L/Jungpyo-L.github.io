---
layout: about
title: About
permalink: /
name_ko: 이정표
subtitle: Incoming Assistant Professor, Yonsei University
description: Jungpyo Lee (이정표) studies robotics and physical AI. He is starting the Robotics and Intelligence Lab at Yonsei University.
profile:
  image: jungpyo-lee-portrait.webp
  image_circular: false
selected_papers: false
social: true
announcements:
  enabled: false
latest_posts:
  enabled: false
---

I study how mechanical design, sensing, and control shape what robots can learn and do. My work in robotics and physical AI spans mechatronics, robotic manipulation, and human augmentation.

I began working on neural interfaces at Yonsei University and the Korea Institute of Science and Technology (KIST). At UC Berkeley, I developed tactile sensors and wearable robots. I earned my Ph.D. in Mechanical Engineering there in 2024 and continued as a postdoctoral scholar in the [Embodied Dexterity Group](https://edg.berkeley.edu/).

{% assign lab_name = "Robotics and Intelligence Lab (RIL)" %}
I’m returning to Yonsei to start the {% if site.lab_url %}[{{ lab_name }}]({{ site.lab_url }}/){% else %}{{ lab_name }}{% endif %} in the School of Electrical and Electronic Engineering. The lab opens on <time datetime="2027-03-01">March 1, 2027</time>.

{% if site.lab_url %}

<p class="lab-links">
  <a href="{{ site.lab_url }}/research/">RIL Research <span aria-hidden="true">↗</span></a>
  <a href="{{ site.lab_url }}/join/">Join the lab <span aria-hidden="true">↗</span></a>
</p>

{% endif %}

<details class="speaker-bio">
  <summary>Speaker bio</summary>
  <p class="mt-2">Jungpyo Lee is an incoming assistant professor in the School of Electrical and Electronic Engineering at Yonsei University, where he is establishing the Robotics and Intelligence Lab. His research in robotics and physical AI spans mechatronics, robotic manipulation, and human augmentation. He received his Ph.D. in Mechanical Engineering from UC Berkeley in 2024 and continued there as a postdoctoral scholar in the Embodied Dexterity Group. He holds B.S. and M.S. degrees in Mechanical Engineering from Yonsei University.</p>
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
