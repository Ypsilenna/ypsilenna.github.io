---
layout: default
title: 'Little Star and the City of Wonders - Summary'
ogimage: /static/image/stories/LSCW-cover.webp
ogdesc: Lusstoni was just a wounded man who one day decided to leave everything behind and depart on a journey to forget about the pain. Everything was going according to the plan for about five minutes until a child adopted him against his will.
---
 <div class="return-link"><a href="/stories"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-caret-left-fill" viewBox="0 0 16 16">
  <path d="m3.86 8.753 5.482 4.796c.646.566 1.658.106 1.658-.753V3.204a1 1 0 0 0-1.659-.753l-5.48 4.796a1 1 0 0 0 0 1.506z"/>
</svg> Stories</a></div>
<div class="novel-container"><div class="novel-left-sidebar">
    <div>  <h2>Little Star and the City of Wonders</h2><br>
          <b>Genre:</b> Fantasy Dramedy<br>
        <b>Rating:</b> <span class="badge badge-16">16+</span><br>    
        <b>Content warnings:</b> Violence, Death, Alcohol/Tobacco Use, Trauma<br>
                  <b>Status:</b> In progress {% include progress.html tag="Little Star and the City of Wonders" total=9 %}
          <b>Synopsis:</b> Lusstoni was just a wounded man who one day decided to leave everything behind and depart on a journey to forget about the pain. Everything was going according to the plan for about five minutes until a child adopted him against his will.<br>

          </div>
    <div><img src="/static/image/stories/LSCW-cover.webp" title="Little Star and the City of Wonders cover image."></div>
<hr>
<center><h2 class="title">Chapters</h2></center>
<ul>
   {% assign stories = site.stories | sort: "date" %}
    {% for story in stories %}
        {% if story.tags contains "Little Star and the City of Wonders" %}
 <li><b><a href="{{ story.url }}#start">{{ story.title }} <span class="badge badge-{{ story.rating }}">{{ story.rating }}+</span></a></b> - <i>{{ story.receipt }}</i></li>
        {% endif %}
    {% endfor %}
</ul><hr>
</div></div>

{% include colormode.html %}
