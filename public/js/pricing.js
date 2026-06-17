// Dino Antidetect — Pricing (independent slot cycles per type, 3-6h each)
var PRICING = [
  {type:"PATREON",name:"Patreon Premium (Shared License)",official:"$90/mo/2PC",monthly:40,lifetime:null,savings:56,fingerprints:"300,000+",features:["All future updates","Full support"],presets:[],isPatreon:true,slotKey:null},
  {type:"TYPE 1",name:"Type 1",official:"$1,800/2PC",monthly:150,lifetime:800,savings:56,fingerprints:"100,000+",features:["5 service presets"],presets:["Facebook","Google","Instagram","TikTok","Twitter"],category:"Social Media",slotKey:"TYPE 1"},
  {type:"TYPE 2",name:"Type 2",official:"$2,290/2PC",monthly:160,lifetime:1000,savings:56,fingerprints:"250,000+",features:["8 service presets","Includes all Type 1 + Amazon, Shopify, eBay"],presets:["Amazon","Shopify","eBay"],category:"E-commerce",slotKey:"TYPE 2"},
  {type:"TYPE 3",name:"Type 3",official:"$2,490/2PC",monthly:170,lifetime:1100,savings:56,fingerprints:"1,000,000+",features:["15 service presets","Includes all Type 2 + 1Xbet, Asos, Baidu, PayPal, Tinder"],presets:["1Xbet","Asos","Baidu","PayPal","Tinder"],category:"Finance & Crypto",slotKey:"TYPE 3"},
  {type:"TYPE 4",name:"Type 4",official:"$2,990/2PC",monthly:180,lifetime:1450,savings:52,fingerprints:"1,000,000+",features:["25 service presets","Includes all Type 3 + Adult platforms"],presets:["OnlyFans","Fansly","ManyVids"],category:"Adult",slotKey:"TYPE 4"},
  {type:"TYPE 5",name:"Type 5",official:"$3,990/2PC",monthly:190,lifetime:1800,savings:55,fingerprints:"1,000,000+",features:["53 service presets","Includes all Type 4 + Betting platforms"],presets:["Bet365","1xBet","Stake","Betway"],category:"Betting",slotKey:"TYPE 5"},
  {type:"TYPE 6",name:"Type 6",official:"$4,990/2PC",monthly:200,lifetime:2200,savings:56,fingerprints:"1,000,000+",features:["66 service presets","Includes all Type 5 + more exchanges"],presets:["Binance","Coinbase","Kraken","KuCoin"],category:"Finance & Crypto",slotKey:"TYPE 6"},
  {type:"TYPE 7",name:"Type 7",official:"$5,990/2PC",monthly:220,lifetime:2500,savings:58,fingerprints:"1,000,000+",features:["77 service presets","Includes all Type 6 + enterprise tools"],presets:["Salesforce","HubSpot","Stripe"],category:"Enterprise",slotKey:"TYPE 7"},
  {type:"TYPE 8",name:"Type 8",official:"$9,490/2PC",monthly:250,lifetime:3500,savings:63,fingerprints:"1,000,000+",features:["94 service presets","Maximum coverage + 2 individual presets"],presets:["Barclays","BBVA","Bank of America","Braintree","Capital One","Craigslist","GeoComply","+2 Individual"],category:"Enterprise",slotKey:"TYPE 8"},
  {type:"TYPE 9",name:"Type 9",official:"$14,000/2PC",monthly:300,lifetime:4000,savings:71,fingerprints:"1,000,000+",features:["96 service presets","GeoComply Enhanced + Xpoint + WiFi Spoofing"],presets:["GeoComply Enhanced","Xpoint","WiFi GeoSpoof"],category:"Enterprise",slotKey:"TYPE 9"}
];

var currentPlan = 'monthly';
var slotData = null;
var countdownTimers = {}; // per-type countdown timers

function fetchSlots() {
  fetch('/api/license/slots')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      slotData = data;
      startAllCountdowns();
      renderPricing();
      updateSlotBanner();
    })
    .catch(function() { slotData = null; });
}

function getSlotInfo(slotKey) {
  if (!slotData || !slotData.slots || !slotKey) return null;
  return slotData.slots[slotKey] || null;
}

function formatCountdown(seconds) {
  if (seconds <= 0) return 'any moment';
  var h = Math.floor(seconds / 3600);
  var m = Math.floor((seconds % 3600) / 60);
  var s = seconds % 60;
  if (h > 0) return h + 'h ' + (m < 10 ? '0' : '') + m + 'm';
  return m + 'm ' + (s < 10 ? '0' : '') + s + 's';
}

function startAllCountdowns() {
  // Clear old timers
  Object.keys(countdownTimers).forEach(function(k) { clearInterval(countdownTimers[k]); });
  countdownTimers = {};
  
  if (!slotData || !slotData.slots) return;
  
  Object.keys(slotData.slots).forEach(function(typeKey) {
    var info = slotData.slots[typeKey];
    if (!info || info.countdownSeconds <= 0) return;
    
    var remaining = info.countdownSeconds;
    countdownTimers[typeKey] = setInterval(function() {
      remaining--;
      if (remaining <= 0) {
        clearInterval(countdownTimers[typeKey]);
        delete countdownTimers[typeKey];
        fetchSlots(); // Refresh all
        return;
      }
      // Update just the countdown text for this type's sold-out card
      updateTypeCountdown(typeKey, remaining);
    }, 1000);
  });
}

function updateTypeCountdown(typeKey, seconds) {
  // Find all sold-out badges for this type and update countdown
  var badges = document.querySelectorAll('.slot-badge[data-type="' + typeKey + '"]');
  badges.forEach(function(badge) {
    if (badge.classList.contains('sold-out')) {
      badge.innerHTML = '⚠️ Sold out — refreshes in ' + formatCountdown(seconds);
    }
  });
}

function updateSlotBanner() {
  var banner = document.getElementById('slotBanner');
  if (!banner) return;
  banner.style.display = 'block';
  
  var totalAvail = 0, totalMax = 0;
  var nextTypes = [];
  if (slotData && slotData.slots) {
    Object.keys(slotData.slots).forEach(function(k) {
      totalAvail += slotData.slots[k].available || 0;
      totalMax += slotData.slots[k].max || 0;
      if (slotData.slots[k].available === 0 && slotData.slots[k].countdownSeconds > 0) {
        nextTypes.push(k + ' (' + formatCountdown(slotData.slots[k].countdownSeconds) + ')');
      }
    });
  }
  
  var html = '🔒 <strong>' + totalAvail + ' slot' + (totalAvail !== 1 ? 's' : '') + ' available</strong> (out of ' + totalMax + '). ';
  if (nextTypes.length > 0) {
    html += 'Next drops: <strong>' + nextTypes.slice(0, 2).join(', ') + '</strong>';
    if (nextTypes.length > 2) html += ' +' + (nextTypes.length - 2) + ' more';
  }
  banner.innerHTML = html;
}

function switchPlan(plan) {
  currentPlan = plan;
  document.querySelectorAll('#planToggle button').forEach(function(b, i) {
    b.classList.toggle('active', (i === 0 && plan === 'monthly') || (i === 1 && plan === 'lifetime'));
  });
  renderPricing();
  updateSlotBanner();
}

function renderPricing() {
  var g = document.getElementById('pricingGrid');
  if (!g) return;
  var h = '';
  PRICING.forEach(function(p) {
    var price = currentPlan === 'monthly' ? p.monthly : p.lifetime;
    if (price === null) return;
    var label = currentPlan === 'monthly' ? '/month' : ' lifetime';
    var popular = p.type === 'TYPE 3' || p.type === 'TYPE 5';
    
    var slotInfo = getSlotInfo(p.slotKey);
    var slotBadge = '';
    var slotDisabled = false;
    
    if (p.slotKey && slotInfo) {
      if (slotInfo.available > 0) {
        var cycleLabel = slotInfo.epochHours ? ' · ' + slotInfo.epochHours + 'h cycle' : '';
        slotBadge = '<div class="slot-badge available" data-type="' + p.slotKey + '">🔥 ' + slotInfo.available + ' slot' + (slotInfo.available > 1 ? 's' : '') + ' left' + cycleLabel + '</div>';
      } else {
        var cd = formatCountdown(slotInfo.countdownSeconds || 0);
        slotBadge = '<div class="slot-badge sold-out" data-type="' + p.slotKey + '">⚠️ Sold out — next in ' + cd + '</div>';
        slotDisabled = true;
      }
    } else if (p.slotKey) {
      slotBadge = '<div class="slot-badge checking">⏳ Checking slots...</div>';
    }
    
    h += '<div class="price-card' + (popular ? ' popular' : '') + (slotDisabled ? ' disabled' : '') + '">';
    if (popular) h += '<div class="popular-badge">' + T[lang].mostPopular + '</div>';
    if (slotBadge) h += slotBadge;
    h += '<h3>' + (p.isPatreon ? p.name : p.name) + '</h3>';
    h += '<div class="official">' + T[lang].vektorPrice + ': ' + p.official + '</div>';
    h += '<div class="price-display"><span class="price-big">$' + price.toLocaleString() + '</span><span class="price-small"> ' + label + '</span><span class="save-tag">-' + p.savings + '%</span></div>';
    h += '<ul class="price-features">';
    h += '<li>' + p.fingerprints + ' fingerprint combos</li>';
    p.features.forEach(function(f) { h += '<li>' + f + '</li>'; });
    h += '<li>' + T[lang].featGenuine + '</li>';
    h += '<li>' + T[lang].featWarranty + '</li>';
    h += '</ul>';
    if (p.presets.length > 0) {
      h += '<button class="btn btn-outline" style="width:100%;margin-bottom:12px;" onclick="openPresets(\'' + p.type + '\')">' + T[lang].viewPresets + ' →</button>';
    }
    if (slotDisabled) {
      h += '<button class="btn btn-outline" style="width:100%;" disabled>🔒 Sold Out</button>';
    } else {
      h += '<button class="btn btn-primary" onclick="goToOrder(\'' + p.type + '\',\'' + currentPlan + '\')">' + (currentPlan === 'monthly' ? T[lang].rentNow.replace('{price}', '$' + price) : T[lang].buyNow.replace('{price}', '$' + price)) + '</button>';
    }
    h += '</div>';
  });
  g.innerHTML = h;
}

function goToOrder(type, plan) {
  window.location.href = '/dashboard?buy=' + encodeURIComponent(type) + '&plan=' + plan;
}

function openPresets(type) {
  var p = PRICING.find(function(x) { return x.type === type; });
  document.getElementById('presetsList').innerHTML = p.presets.map(function(s) {
    return '<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:0.9rem;">' + s + '</div>';
  }).join('');
  document.getElementById('presetsModal').classList.add('show');
}

function closePresets() { document.getElementById('presetsModal').classList.remove('show'); }

fetchSlots();
