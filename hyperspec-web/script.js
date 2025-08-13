<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2575.5">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica; min-height: 14.0px}
  </style>
</head>
<body>
<p class="p1">document.addEventListener('DOMContentLoaded', () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">  </span>const anomalyImg = document.getElementById('anomaly');</p>
<p class="p1"><span class="Apple-converted-space">  </span>const opacityRange = document.getElementById('opacityRange');</p>
<p class="p1"><span class="Apple-converted-space">  </span>const modelName = document.getElementById('modelName');</p>
<p class="p1"><span class="Apple-converted-space">  </span>const timestamp = document.getElementById('timestamp');</p>
<p class="p1"><span class="Apple-converted-space">  </span>const anomalyPercent = document.getElementById('anomalyPercent');</p>
<p class="p1"><span class="Apple-converted-space">  </span>const anomalyList = document.getElementById('anomalyList');</p>
<p class="p1"><span class="Apple-converted-space">  </span>const refreshBtn = document.getElementById('refreshBtn');</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>function setOpacity(val){ anomalyImg.style.opacity = (val/100).toString(); }</p>
<p class="p1"><span class="Apple-converted-space">  </span>opacityRange.addEventListener('input', e =&gt; setOpacity(e.target.value));</p>
<p class="p1"><span class="Apple-converted-space">  </span>setOpacity(opacityRange.value);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>async function loadResults(){</p>
<p class="p1"><span class="Apple-converted-space">    </span>try{</p>
<p class="p1"><span class="Apple-converted-space">      </span>// results.json should be in same folder (or set to your API endpoint)</p>
<p class="p1"><span class="Apple-converted-space">      </span>const res = await fetch('results.json', {cache: "no-store"});</p>
<p class="p1"><span class="Apple-converted-space">      </span>if(!res.ok) throw new Error('results.json not found');</p>
<p class="p1"><span class="Apple-converted-space">      </span>const data = await res.json();</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">      </span>modelName.textContent = data.model || '—';</p>
<p class="p1"><span class="Apple-converted-space">      </span>timestamp.textContent = data.timestamp || '—';</p>
<p class="p1"><span class="Apple-converted-space">      </span>anomalyPercent.textContent = (data.anomaly_percentage !== undefined) ? data.anomaly_percentage + '%' : '—';</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">      </span>anomalyList.innerHTML = '';</p>
<p class="p1"><span class="Apple-converted-space">      </span>if(Array.isArray(data.anomalies)){</p>
<p class="p1"><span class="Apple-converted-space">        </span>data.anomalies.slice(0,10).forEach(a =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">          </span>const li = document.createElement('li');</p>
<p class="p1"><span class="Apple-converted-space">          </span>li.textContent = `(${a.x}, ${a.y}) score: ${Number(a.score).toFixed(3)}`;</p>
<p class="p1"><span class="Apple-converted-space">          </span>anomalyList.appendChild(li);</p>
<p class="p1"><span class="Apple-converted-space">        </span>});</p>
<p class="p1"><span class="Apple-converted-space">      </span>}</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">      </span>// optionally switch images if results.json contains paths</p>
<p class="p1"><span class="Apple-converted-space">      </span>if(data.original_image) document.getElementById('original').src = data.original_image;</p>
<p class="p1"><span class="Apple-converted-space">      </span>if(data.anomaly_image) document.getElementById('anomaly').src = data.anomaly_image;</p>
<p class="p1"><span class="Apple-converted-space">    </span>} catch(err){</p>
<p class="p1"><span class="Apple-converted-space">      </span>console.warn('Could not load results.json — using local images.', err);</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p1"><span class="Apple-converted-space">  </span>}</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>refreshBtn.addEventListener('click', loadResults);</p>
<p class="p1"><span class="Apple-converted-space">  </span>loadResults();</p>
<p class="p1">});</p>
</body>
</html>
