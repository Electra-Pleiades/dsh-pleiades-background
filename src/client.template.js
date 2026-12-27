window.__ModuleLoader__.load({
  id: '@local/pleiades-background',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    // Sparse, static star-atlas motifs for the ink-blue chrome. Each is a
    // self-contained SVG data URL; no network requests or animation are used.
    const svgUrl = (markup) => `url("data:image/svg+xml,${encodeURIComponent(markup)}")`;
    const recolorSvgUrl = (url, colors) => {
      const markup = decodeURIComponent(url.slice(url.indexOf(',') + 1, -2));
      return svgUrl(markup.replace(/#[0-9a-f]{3,8}/gi, (token) => colors[token.toLowerCase()] ?? token));
    };
    const editSvgUrl = (url, edit) => {
      const markup = decodeURIComponent(url.slice(url.indexOf(',') + 1, -2));
      return svgUrl(edit(markup));
    };
    const DUST_SIDEBAR = svgUrl(
      '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="320" viewBox="0 0 280 320" fill="none">'
      + '<g fill="#b8d2fa">'
      + '<circle cx="34" cy="30" r="1.05" opacity=".32"/>'
      + '<circle cx="154" cy="24" r=".65" opacity=".24"/>'
      + '<circle cx="242" cy="102" r="1.15" opacity=".31"/>'
      + '<circle cx="228" cy="258" r=".75" opacity=".25"/>'
      + '<circle cx="72" cy="298" r=".9" opacity=".28"/>'
      + '</g><g fill="#c6dbff">'
      + '<path d="M198 183l1.25 3.9 3.9 1.25-3.9 1.25L198 193.3l-1.25-3.9-3.9-1.25 3.9-1.25Z" opacity=".27"/>'
      + '<path d="M46 153l.8 2.5 2.5.8-2.5.8-.8 2.5-.8-2.5-2.5-.8 2.5-.8Z" opacity=".22"/>'
      + '</g></svg>',
    );
    const DUST_DIALOG = svgUrl(
      '<svg xmlns="http://www.w3.org/2000/svg" width="520" height="420" viewBox="0 0 520 420" fill="none">'
      + '<g fill="#b8d2fa">'
      + '<circle cx="52" cy="38" r="1.05" opacity=".3"/>'
      + '<circle cx="218" cy="26" r=".7" opacity=".23"/>'
      + '<circle cx="462" cy="112" r="1.2" opacity=".3"/>'
      + '<circle cx="138" cy="168" r=".65" opacity=".22"/>'
      + '<circle cx="338" cy="218" r=".9" opacity=".26"/>'
      + '<circle cx="78" cy="340" r=".8" opacity=".25"/>'
      + '<circle cx="284" cy="356" r="1.05" opacity=".28"/>'
      + '</g><g fill="#c6dbff">'
      + '<path d="M420 300l1.4 4.2 4.2 1.4-4.2 1.4-1.4 4.2-1.4-4.2-4.2-1.4 4.2-1.4Z" opacity=".27"/>'
      + '<path d="M290 87l.8 2.5 2.5.8-2.5.8-.8 2.5-.8-2.5-2.5-.8 2.5-.8Z" opacity=".2"/>'
      + '</g></svg>',
    );
    const MOTIF_PLEIADES = svgUrl(
      '<svg xmlns="http://www.w3.org/2000/svg" width="380" height="300" viewBox="0 0 380 300" fill="none">'
      // A soft, static star cluster in the spirit of the reference inset:
      // only blue-white stars, widened glow, tapered diffraction flares and
      // faint patches of reflection nebulosity. No connecting lines.
      + '<defs>'
      + '<radialGradient id="pl-blue"><stop offset="0" stop-color="#d6f6ff" stop-opacity=".5"/><stop offset=".12" stop-color="#aeeaff" stop-opacity=".4"/><stop offset=".28" stop-color="#83ddff" stop-opacity=".27"/><stop offset=".48" stop-color="#61ccfa" stop-opacity=".14"/><stop offset=".7" stop-color="#4bb8ee" stop-opacity=".055"/><stop offset=".88" stop-color="#3daeda" stop-opacity=".012"/><stop offset="1" stop-color="#3daeda" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="pl-ray"><stop offset="0" stop-color="#f3fdff" stop-opacity=".98"/><stop offset=".12" stop-color="#d9f7ff" stop-opacity=".74"/><stop offset=".3" stop-color="#a5e8ff" stop-opacity=".44"/><stop offset=".52" stop-color="#6ed6ff" stop-opacity=".18"/><stop offset=".76" stop-color="#55c8ff" stop-opacity=".045"/><stop offset="1" stop-color="#4cc2ff" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="pl-core"><stop offset="0" stop-color="#ffffff" stop-opacity=".98"/><stop offset=".16" stop-color="#f5fdff" stop-opacity=".95"/><stop offset=".38" stop-color="#c4f1ff" stop-opacity=".68"/><stop offset=".62" stop-color="#79d9ff" stop-opacity=".29"/><stop offset=".84" stop-color="#55c8ff" stop-opacity=".06"/><stop offset="1" stop-color="#4ac2ff" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="pl-neb"><stop offset="0" stop-color="#2e9fdb" stop-opacity=".14"/><stop offset=".55" stop-color="#2388c8" stop-opacity=".06"/><stop offset="1" stop-color="#2288c8" stop-opacity="0"/></radialGradient>'
      + '</defs>'
      + '<g fill="url(#pl-neb)">'
      + '<ellipse cx="165" cy="190" rx="125" ry="76"/>'
      + '<ellipse cx="300" cy="88" rx="80" ry="65"/>'
      + '<ellipse cx="310" cy="175" rx="62" ry="54"/>'
      + '</g>'
      + '<g fill="url(#pl-blue)">'
      + '<circle cx="160" cy="198.8" r="46"/>'
      + '<circle cx="49.2" cy="236.8" r="30"/>'
      + '<circle cx="337.3" cy="159.9" r="32"/>'
      + '<circle cx="248.5" cy="229.5" r="26"/>'
      + '<circle cx="292.7" cy="59.4" r="26"/>'
      + '<circle cx="257" cy="98.2" r="19"/>'
      + '<circle cx="331.5" cy="106.5" r="15"/>'
      + '<circle cx="42.6" cy="211.7" r="8"/>'
      + '<circle cx="240" cy="42.7" r="11"/>'
      + '<circle cx="232.5" cy="52.5" r="8"/>'
      + '<circle cx="337.5" cy="183" r="7"/>'
      + '<circle cx="272.5" cy="104" r="6"/>'
      + '<circle cx="149.5" cy="144" r="5"/>'
      + '<circle cx="169.5" cy="67" r="4"/>'
      + '<circle cx="137.5" cy="53" r="4"/>'
      + '<circle cx="221.5" cy="139" r="4"/>'
      + '</g>'
      + '<g fill="url(#pl-ray)">'
      + '<ellipse cx="160" cy="198.8" rx="52" ry="2.3"/><ellipse cx="160" cy="198.8" rx="1.75" ry="29"/>'
      + '<ellipse cx="49.2" cy="236.8" rx="22" ry="1.6"/><ellipse cx="49.2" cy="236.8" rx="1.25" ry="18"/>'
      + '<ellipse cx="337.3" cy="159.9" rx="24" ry="1.7"/><ellipse cx="337.3" cy="159.9" rx="1.3" ry="19"/>'
      + '<ellipse cx="248.5" cy="229.5" rx="18" ry="1.3"/><ellipse cx="248.5" cy="229.5" rx="1.1" ry="17"/>'
      + '<ellipse cx="292.7" cy="59.4" rx="17" ry="1.3"/><ellipse cx="292.7" cy="59.4" rx="1.15" ry="16"/>'
      + '<ellipse cx="257" cy="98.2" rx="12" ry="1"/><ellipse cx="257" cy="98.2" rx=".9" ry="11"/>'
      + '<ellipse cx="331.5" cy="106.5" rx="9" ry=".9"/><ellipse cx="331.5" cy="106.5" rx=".8" ry="9"/>'
      + '<ellipse cx="42.6" cy="211.7" rx="5.5" ry=".6"/><ellipse cx="42.6" cy="211.7" rx=".5" ry="5.5"/>'
      + '<ellipse cx="240" cy="42.7" rx="7.5" ry=".7"/><ellipse cx="240" cy="42.7" rx=".6" ry="7.5"/>'
      + '<ellipse cx="232.5" cy="52.5" rx="5.5" ry=".55"/><ellipse cx="232.5" cy="52.5" rx=".48" ry="5.5"/>'
      + '<ellipse cx="337.5" cy="183" rx="4.5" ry=".5"/><ellipse cx="337.5" cy="183" rx=".42" ry="4.5"/>'
      + '<ellipse cx="272.5" cy="104" rx="3.5" ry=".4"/><ellipse cx="272.5" cy="104" rx=".34" ry="3.5"/>'
      + '</g>'
      // A wider, very low-opacity flare under the fine spikes bridges the
      // star's halo into its diffraction rays; the bloom below then melts the
      // pinpoint core into both without a hard disk edge.
      + '<g fill="url(#pl-ray)" opacity=".2">'
      + '<ellipse cx="160" cy="198.8" rx="43" ry="5.2"/><ellipse cx="160" cy="198.8" rx="4" ry="24"/>'
      + '<ellipse cx="49.2" cy="236.8" rx="18" ry="3.5"/><ellipse cx="49.2" cy="236.8" rx="2.9" ry="14.5"/>'
      + '<ellipse cx="337.3" cy="159.9" rx="20" ry="3.7"/><ellipse cx="337.3" cy="159.9" rx="3" ry="15.5"/>'
      + '<ellipse cx="248.5" cy="229.5" rx="14.5" ry="2.8"/><ellipse cx="248.5" cy="229.5" rx="2.4" ry="13.5"/>'
      + '<ellipse cx="292.7" cy="59.4" rx="13" ry="2.7"/><ellipse cx="292.7" cy="59.4" rx="2.3" ry="12.5"/>'
      + '<ellipse cx="257" cy="98.2" rx="9" ry="2.1"/><ellipse cx="257" cy="98.2" rx="1.8" ry="9.2"/>'
      + '<ellipse cx="331.5" cy="106.5" rx="7" ry="1.9"/><ellipse cx="331.5" cy="106.5" rx="1.7" ry="7.5"/>'
      + '</g>'
      + '<g fill="url(#pl-ray)" opacity=".34">'
      + '<ellipse cx="160" cy="198.8" rx="15" ry="1.15" transform="rotate(45 160 198.8)"/>'
      + '<ellipse cx="49.2" cy="236.8" rx="7" ry=".75" transform="rotate(45 49.2 236.8)"/>'
      + '<ellipse cx="337.3" cy="159.9" rx="8" ry=".8" transform="rotate(45 337.3 159.9)"/>'
      + '<ellipse cx="292.7" cy="59.4" rx="6" ry=".7" transform="rotate(45 292.7 59.4)"/>'
      + '<ellipse cx="248.5" cy="229.5" rx="6" ry=".65" transform="rotate(45 248.5 229.5)"/>'
      + '</g>'
      + '<g fill="#a8ddff">'
      + '<circle cx="75.5" cy="292" r=".75" opacity=".5"/>'
      + '<circle cx="16.5" cy="141" r=".9" opacity=".52"/>'
      + '<circle cx="369.5" cy="16" r=".8" opacity=".5"/>'
      + '<circle cx="273.5" cy="242" r="1.1" opacity=".68"/>'
      + '<circle cx="221.5" cy="139" r="1.3" opacity=".75"/>'
      + '<circle cx="77.5" cy="139" r="1" opacity=".68"/>'
      + '<circle cx="276.5" cy="260" r=".9" opacity=".58"/>'
      + '<circle cx="176.5" cy="254" r=".9" opacity=".58"/>'
      + '<circle cx="187.5" cy="286" r=".75" opacity=".5"/>'
      + '</g>'
      + '<g fill="url(#pl-core)">'
      + '<circle cx="160" cy="198.8" r="10.6"/>'
      + '<circle cx="49.2" cy="236.8" r="9.7"/>'
      + '<circle cx="337.3" cy="159.9" r="9.9"/>'
      + '<circle cx="248.5" cy="229.5" r="8.7"/>'
      + '<circle cx="292.7" cy="59.4" r="8.5"/>'
      + '<circle cx="257" cy="98.2" r="6.9"/>'
      + '<circle cx="331.5" cy="106.5" r="5.8"/>'
      + '<circle cx="42.6" cy="211.7" r="3.5"/>'
      + '<circle cx="240" cy="42.7" r="3.5"/>'
      + '<circle cx="232.5" cy="52.5" r="2.5"/>'
      + '<circle cx="337.5" cy="183" r="3.7"/>'
      + '<circle cx="272.5" cy="104" r="2.8"/>'
      + '<circle cx="149.5" cy="144" r="2.65"/>'
      + '<circle cx="169.5" cy="67" r="2.3"/>'
      + '<circle cx="137.5" cy="53" r="2.4"/>'
      + '</g>'
      + '<g fill="#f8feff" opacity=".96">'
      + '<circle cx="160" cy="198.8" r="2.7"/>'
      + '<circle cx="49.2" cy="236.8" r="2.45"/>'
      + '<circle cx="337.3" cy="159.9" r="2.5"/>'
      + '<circle cx="248.5" cy="229.5" r="2.2"/>'
      + '<circle cx="292.7" cy="59.4" r="2.15"/>'
      + '<circle cx="257" cy="98.2" r="1.74"/>'
      + '<circle cx="331.5" cy="106.5" r="1.45"/>'
      + '<circle cx="42.6" cy="211.7" r=".87"/>'
      + '<circle cx="240" cy="42.7" r=".87"/>'
      + '<circle cx="232.5" cy="52.5" r=".64"/>'
      + '<circle cx="337.5" cy="183" r=".93"/>'
      + '<circle cx="272.5" cy="104" r=".7"/>'
      + '<circle cx="149.5" cy="144" r=".67"/>'
      + '<circle cx="169.5" cy="67" r=".58"/>'
      + '<circle cx="137.5" cy="53" r=".61"/>'
      + '</g></svg>',
    );
    const MOTIF_TAURUS = svgUrl(
      '<svg xmlns="http://www.w3.org/2000/svg" width="380" height="240" viewBox="0 0 380 240" fill="none">'
      // Main figure follows the supplied reference: Elnath–B–Ain, the Hyades
      // head with Aldebaran, the upper-right blue star, and the body toward 1 Tau.
      // The 10px pad keeps the gold corner star's halo and flares unclipped.
      + '<g transform="translate(10 10)">'
      + '<g stroke="#a9c1e6" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M52.5 12L149.1 76.2L180.6 114.5L188.6 126.9L194.7 130.7L274.1 60.9"/>'
      + '<path d="M180.6 114.5L162.7 140.6L17.3 85.6"/>'
      + '<path d="M162.7 140.6L181.1 147.4L202.7 149.7L250.9 179.8"/>'
      + '<path d="M194.7 130.7L202.7 149.7"/>'
      + '<path d="M250.9 179.8L342.7 208" stroke-width="1.05" stroke-opacity=".6"/>'
      + '</g>'
      // Soft star halos carry the reference colours: cyan-blue, warm gold,
      // a pale rose Aldebaran and the lone red 119 Tauri below Tianhua.
      + '<defs>'
      + '<radialGradient id="ta-blue"><stop offset="0" stop-color="#8edfff" stop-opacity=".42"/><stop offset=".48" stop-color="#4fc0ff" stop-opacity=".15"/><stop offset="1" stop-color="#3badff" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-gold"><stop offset="0" stop-color="#ffe5a1" stop-opacity=".4"/><stop offset=".5" stop-color="#ffc657" stop-opacity=".14"/><stop offset="1" stop-color="#ffc04d" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-rose"><stop offset="0" stop-color="#fff6ed" stop-opacity=".42"/><stop offset=".4" stop-color="#ffd3c0" stop-opacity=".16"/><stop offset="1" stop-color="#ffc3b4" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-red"><stop offset="0" stop-color="#ffad88" stop-opacity=".4"/><stop offset="1" stop-color="#ff6b4a" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-ray-blue"><stop offset="0" stop-color="#d9f6ff" stop-opacity=".95"/><stop offset=".32" stop-color="#86dfff" stop-opacity=".44"/><stop offset="1" stop-color="#4ac0ff" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-ray-gold"><stop offset="0" stop-color="#fff4cb" stop-opacity=".95"/><stop offset=".32" stop-color="#ffd77e" stop-opacity=".42"/><stop offset="1" stop-color="#ffca5c" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-ray-rose"><stop offset="0" stop-color="#fffaf3" stop-opacity=".96"/><stop offset=".32" stop-color="#ffd9c8" stop-opacity=".45"/><stop offset="1" stop-color="#ffc5b4" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="ta-ray-red"><stop offset="0" stop-color="#ffd1b6" stop-opacity=".95"/><stop offset=".35" stop-color="#ff9e78" stop-opacity=".4"/><stop offset="1" stop-color="#ff815c" stop-opacity="0"/></radialGradient>'
      + '</defs><g>'
      + '<circle cx="52.5" cy="12" r="11.5" fill="url(#ta-blue)"/>'
      + '<circle cx="274.1" cy="60.9" r="13" fill="url(#ta-blue)"/>'
      + '<circle cx="162.7" cy="140.6" r="19" fill="url(#ta-rose)"/>'
      + '<circle cx="17.3" cy="85.6" r="8.5" fill="url(#ta-blue)"/>'
      + '<circle cx="250.9" cy="179.8" r="10" fill="url(#ta-blue)"/>'
      + '<circle cx="149.1" cy="76.2" r="6" fill="url(#ta-blue)"/>'
      + '<circle cx="180.6" cy="114.5" r="8" fill="url(#ta-gold)"/>'
      + '<circle cx="202.7" cy="149.7" r="8" fill="url(#ta-gold)"/>'
      + '<circle cx="342.7" cy="208" r="11.5" fill="url(#ta-gold)"/>'
      + '<circle cx="236.1" cy="83.9" r="6.5" fill="url(#ta-gold)"/>'
      + '<circle cx="27.6" cy="113.5" r="5.8" fill="url(#ta-red)"/>'
      + '<circle cx="194.7" cy="130.7" r="4" fill="url(#ta-gold)"/>'
      + '<circle cx="188.6" cy="126.9" r="3" fill="url(#ta-blue)"/>'
      + '<circle cx="181.1" cy="147.4" r="3.2" fill="url(#ta-blue)"/>'
      + '</g>'
      // Tapered radial flares replace hard cross strokes. They are soft
      // gradients in elongated ellipses, so each tip fades like real starlight.
      + '<g fill="url(#ta-ray-blue)">'
      + '<ellipse cx="52.5" cy="12" rx="15" ry="1.35"/><ellipse cx="52.5" cy="12" rx="1.05" ry="10.4"/>'
      + '<ellipse cx="274.1" cy="60.9" rx="18.5" ry="1.55"/><ellipse cx="274.1" cy="60.9" rx="1.25" ry="14"/>'
      + '<ellipse cx="250.9" cy="179.8" rx="10.8" ry=".9"/><ellipse cx="250.9" cy="179.8" rx=".8" ry="10.3"/>'
      + '<ellipse cx="17.3" cy="85.6" rx="8.2" ry=".7"/><ellipse cx="17.3" cy="85.6" rx=".62" ry="8.4"/>'
      + '<ellipse cx="149.1" cy="76.2" rx="5.3" ry=".5"/><ellipse cx="149.1" cy="76.2" rx=".46" ry="5.3"/>'
      + '<ellipse cx="188.6" cy="126.9" rx="3.3" ry=".4"/><ellipse cx="188.6" cy="126.9" rx=".34" ry="3.1"/>'
      + '<ellipse cx="181.1" cy="147.4" rx="3.4" ry=".4"/><ellipse cx="181.1" cy="147.4" rx=".34" ry="3.2"/>'
      + '</g><g fill="url(#ta-ray-rose)">'
      + '<ellipse cx="162.7" cy="140.6" rx="22" ry="1.9"/><ellipse cx="162.7" cy="140.6" rx="1.5" ry="19"/>'
      + '</g><g fill="url(#ta-ray-gold)">'
      + '<ellipse cx="180.6" cy="114.5" rx="8.1" ry=".78"/><ellipse cx="180.6" cy="114.5" rx=".7" ry="8.3"/>'
      + '<ellipse cx="202.7" cy="149.7" rx="8.4" ry=".8"/><ellipse cx="202.7" cy="149.7" rx=".7" ry="8.4"/>'
      + '<ellipse cx="342.7" cy="208" rx="14.5" ry="1.35"/><ellipse cx="342.7" cy="208" rx="1.05" ry="11.4"/>'
      + '<ellipse cx="236.1" cy="83.9" rx="6.2" ry=".62"/><ellipse cx="236.1" cy="83.9" rx=".52" ry="6.2"/>'
      + '<ellipse cx="194.7" cy="130.7" rx="4.4" ry=".5"/><ellipse cx="194.7" cy="130.7" rx=".4" ry="4.2"/>'
      + '</g><g fill="url(#ta-ray-red)">'
      + '<ellipse cx="27.6" cy="113.5" rx="5.6" ry=".55"/><ellipse cx="27.6" cy="113.5" rx=".47" ry="5.5"/>'
      + '</g><g opacity=".5">'
      + '<g fill="url(#ta-ray-blue)">'
      + '<ellipse cx="52.5" cy="12" rx="7.2" ry=".65" transform="rotate(45 52.5 12)"/>'
      + '<ellipse cx="274.1" cy="60.9" rx="9" ry=".75" transform="rotate(45 274.1 60.9)"/>'
      + '<ellipse cx="250.9" cy="179.8" rx="5.3" ry=".5" transform="rotate(45 250.9 179.8)"/>'
      + '</g><g fill="url(#ta-ray-rose)">'
      + '<ellipse cx="162.7" cy="140.6" rx="9.5" ry=".8" transform="rotate(45 162.7 140.6)"/>'
      + '</g><g fill="url(#ta-ray-gold)">'
      + '<ellipse cx="342.7" cy="208" rx="6.8" ry=".65" transform="rotate(45 342.7 208)"/>'
      + '<ellipse cx="180.6" cy="114.5" rx="4.1" ry=".45" transform="rotate(45 180.6 114.5)"/>'
      + '</g>'
      + '</g>'
      // A broad, almost translucent ray lies beneath each crisp spike: it
      // lets light spill out of the halo before it narrows into the fine flare.
      + '<g opacity=".16">'
      + '<g fill="url(#ta-ray-blue)">'
      + '<ellipse cx="52.5" cy="12" rx="12.5" ry="2.7"/><ellipse cx="52.5" cy="12" rx="2.1" ry="9.3"/>'
      + '<ellipse cx="274.1" cy="60.9" rx="15" ry="3.1"/><ellipse cx="274.1" cy="60.9" rx="2.5" ry="12.8"/>'
      + '<ellipse cx="250.9" cy="179.8" rx="9" ry="2.1"/><ellipse cx="250.9" cy="179.8" rx="1.7" ry="9"/>'
      + '<ellipse cx="17.3" cy="85.6" rx="6.8" ry="1.5"/><ellipse cx="17.3" cy="85.6" rx="1.25" ry="7.3"/>'
      + '<ellipse cx="149.1" cy="76.2" rx="4.4" ry="1.1"/><ellipse cx="149.1" cy="76.2" rx=".95" ry="4.6"/>'
      + '</g><g fill="url(#ta-ray-gold)">'
      + '<ellipse cx="180.6" cy="114.5" rx="6.7" ry="1.65"/><ellipse cx="180.6" cy="114.5" rx="1.45" ry="7.1"/>'
      + '<ellipse cx="202.7" cy="149.7" rx="6.9" ry="1.7"/><ellipse cx="202.7" cy="149.7" rx="1.45" ry="7.2"/>'
      + '<ellipse cx="342.7" cy="208" rx="12" ry="2.9"/><ellipse cx="342.7" cy="208" rx="2.2" ry="10.2"/>'
      + '<ellipse cx="236.1" cy="83.9" rx="5.1" ry="1.35"/><ellipse cx="236.1" cy="83.9" rx="1.1" ry="5.4"/>'
      + '<ellipse cx="194.7" cy="130.7" rx="3.7" ry="1.05"/><ellipse cx="194.7" cy="130.7" rx=".9" ry="3.7"/>'
      + '</g><g fill="url(#ta-ray-rose)">'
      + '<ellipse cx="162.7" cy="140.6" rx="18.2" ry="4"/><ellipse cx="162.7" cy="140.6" rx="3.2" ry="17"/>'
      + '</g><g fill="url(#ta-ray-red)">'
      + '<ellipse cx="27.6" cy="113.5" rx="4.6" ry="1.2"/><ellipse cx="27.6" cy="113.5" rx="1" ry="4.8"/>'
      + '</g></g>'
      // Every core is now a coloured radial bloom with a small hot centre.
      // The hue fades from white into the star's own light and then into the
      // same family as its halo and flares, instead of ending at a flat disc.
      + '<g fill="url(#ta-ray-blue)">'
      + '<circle cx="52.5" cy="12" r="8.3"/>'
      + '<circle cx="274.1" cy="60.9" r="8.8"/>'
      + '<circle cx="280.8" cy="60" r="2.9"/>'
      + '<circle cx="17.3" cy="85.6" r="6.3"/>'
      + '<circle cx="250.9" cy="179.8" r="6.7"/>'
      + '<circle cx="149.1" cy="76.2" r="4.4"/>'
      + '<circle cx="188.6" cy="126.9" r="3.1"/>'
      + '<circle cx="181.1" cy="147.4" r="3.6"/>'
      + '</g><g fill="url(#ta-ray-gold)">'
      + '<circle cx="180.6" cy="114.5" r="6.2"/>'
      + '<circle cx="202.7" cy="149.7" r="6.2"/>'
      + '<circle cx="342.7" cy="208" r="8.1"/>'
      + '<circle cx="236.1" cy="83.9" r="4.6"/>'
      + '<circle cx="194.7" cy="130.7" r="4.3"/>'
      + '</g><g fill="url(#ta-ray-rose)">'
      + '<circle cx="162.7" cy="140.6" r="11"/>'
      + '</g><g fill="url(#ta-ray-red)">'
      + '<circle cx="27.6" cy="113.5" r="4.4"/>'
      + '</g>'
      + '<g>'
      + '<circle cx="52.5" cy="12" r="2" fill="#f5fcff" opacity=".97"/>'
      + '<circle cx="274.1" cy="60.9" r="2.1" fill="#f3fbff" opacity=".97"/>'
      + '<circle cx="280.8" cy="60" r=".7" fill="#e0f6ff" opacity=".92"/>'
      + '<circle cx="162.7" cy="140.6" r="2.65" fill="#fffaf1" opacity=".97"/>'
      + '<circle cx="17.3" cy="85.6" r="1.5" fill="#d9eeff" opacity=".96"/>'
      + '<circle cx="250.9" cy="179.8" r="1.6" fill="#e9faff" opacity=".96"/>'
      + '<circle cx="149.1" cy="76.2" r="1.05" fill="#e0f7ff" opacity=".95"/>'
      + '<circle cx="180.6" cy="114.5" r="1.5" fill="#fff5d7" opacity=".97"/>'
      + '<circle cx="202.7" cy="149.7" r="1.5" fill="#fff8e2" opacity=".97"/>'
      + '<circle cx="342.7" cy="208" r="1.95" fill="#fffbe2" opacity=".97"/>'
      + '<circle cx="236.1" cy="83.9" r="1.1" fill="#fff2cf" opacity=".95"/>'
      + '<circle cx="27.6" cy="113.5" r="1.05" fill="#ffd8c4" opacity=".95"/>'
      + '<circle cx="188.6" cy="126.9" r=".75" fill="#dff9ff" opacity=".94"/>'
      + '<circle cx="194.7" cy="130.7" r="1" fill="#fff9e9" opacity=".96"/>'
      + '<circle cx="181.1" cy="147.4" r=".85" fill="#e0fbff" opacity=".95"/>'
      + '</g>'
      // The reference's boxed Pleiades inset, reduced to a quiet corner cluster.
      + '<g stroke="#9dbce8" stroke-opacity=".26" stroke-width=".7">'
      + '<rect x="291" y="11" width="58" height="53" rx="2.5"/>'
      + '</g><circle cx="318.5" cy="44.9" r="5" fill="url(#ta-blue)"/>'
      + '<g fill="url(#ta-ray-blue)">'
      + '<ellipse cx="318.5" cy="44.9" rx="5.4" ry=".55"/><ellipse cx="318.5" cy="44.9" rx=".44" ry="5.4"/>'
      + '<ellipse cx="303" cy="50.2" rx="3.8" ry=".42"/><ellipse cx="303" cy="50.2" rx=".34" ry="3.8"/>'
      + '<ellipse cx="343.3" cy="39.5" rx="3.6" ry=".4"/><ellipse cx="343.3" cy="39.5" rx=".33" ry="3.6"/>'
      + '<ellipse cx="330.9" cy="49.2" rx="3.5" ry=".4"/><ellipse cx="330.9" cy="49.2" rx=".33" ry="3.5"/>'
      + '<ellipse cx="337.1" cy="25.4" rx="3" ry=".34"/><ellipse cx="337.1" cy="25.4" rx=".28" ry="3"/>'
      + '<ellipse cx="332.1" cy="30.8" rx="2.8" ry=".32"/><ellipse cx="332.1" cy="30.8" rx=".27" ry="2.8"/>'
      + '</g>'
      + '<g fill="#a8dcff" opacity=".9">'
      + '<circle cx="318.5" cy="44.9" r="2.4"/>'
      + '<circle cx="303" cy="50.2" r="2"/>'
      + '<circle cx="343.3" cy="39.5" r="1.8"/>'
      + '<circle cx="330.9" cy="49.2" r="1.8"/>'
      + '<circle cx="337.1" cy="25.4" r="1.5"/>'
      + '<circle cx="332.1" cy="30.8" r="1.4"/>'
      + '<circle cx="342.5" cy="32" r="1.1"/>'
      + '<circle cx="302.1" cy="46.7" r=".8"/>'
      + '<circle cx="329.7" cy="23" r=".8"/>'
      + '<circle cx="328.7" cy="24.4" r=".7"/>'
      + '</g></g></svg>',
    );
    const MOTIF_TOPBAR = svgUrl(
      '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="24" viewBox="0 0 420 24" fill="none">'
      + '<defs>'
      + '<linearGradient id="tb-tail" gradientUnits="userSpaceOnUse" x1="297" y1="19.7" x2="366" y2="8.7">'
      + '<stop offset="0" stop-color="#91b8ef" stop-opacity="0"/><stop offset=".34" stop-color="#a9c7f6" stop-opacity=".2"/><stop offset=".72" stop-color="#d2e7ff" stop-opacity=".7"/><stop offset="1" stop-color="#f4fbff" stop-opacity=".98"/>'
      + '</linearGradient>'
      + '<radialGradient id="tb-head"><stop offset="0" stop-color="#e7f5ff" stop-opacity=".62"/><stop offset="1" stop-color="#a9c9f7" stop-opacity="0"/></radialGradient>'
      + '</defs>'
      + '<g fill="#c2d7fb">'
      + '<circle cx="32" cy="11" r="1" opacity=".32"/>'
      + '<circle cx="205" cy="8.5" r=".7" opacity=".26"/>'
      + '<circle cx="278" cy="15" r=".9" opacity=".3"/>'
      + '<circle cx="404" cy="6" r=".65" opacity=".25"/>'
      + '<path d="M120 5.8l1.1 3 3 1.1-3 1.1-1.1 3-1.1-3-3-1.1 3-1.1Z" opacity=".36"/>'
      + '</g>'
      + '<circle cx="370" cy="7.4" r="6.2" fill="url(#tb-head)"/>'
      + '<path d="M297 19.7Q333 14.7 366 8.7" fill="none" stroke="url(#tb-tail)" stroke-width="1.25" stroke-linecap="round"/>'
      + '<g fill="#d5e9ff"><circle cx="312" cy="17.7" r=".35" opacity=".34"/><circle cx="324" cy="16" r=".3" opacity=".3"/><circle cx="338" cy="14" r=".32" opacity=".3"/><circle cx="350" cy="12" r=".28" opacity=".24"/></g>'
      + '<path d="M370 1.7C370.55 5.05 371.75 6.25 375.1 7.4C371.75 8.55 370.55 9.75 370 13.1C369.45 9.75 368.25 8.55 364.9 7.4C368.25 6.25 369.45 5.05 370 1.7Z" fill="#dff1ff" opacity=".86"/>'
      + '<circle cx="370" cy="7.4" r="1.15" fill="#f5fbff" opacity=".92"/>'
      + '</svg>',
    );

    // Daylight versions keep the same positive artwork but carry the star
    // colour toward white-hot light: white centers sit inside low-saturation
    // azure/amber/rose fringes so the stars stay readable on the morning
    // plate without looking like coloured ink.
    const MOTIF_PLEIADES_DAY = recolorSvgUrl(MOTIF_PLEIADES, {
      '#d6f6ff': '#94d7f2', '#aeeaff': '#9dddf6', '#83ddff': '#9cd7f1', '#61ccfa': '#9ad0e9',
      '#4bb8ee': '#9ac8df', '#3daeda': '#98c0d9', '#f3fdff': '#82c9e8', '#d9f7ff': '#91d0ec',
      '#a5e8ff': '#a0d9f2', '#6ed6ff': '#b3dff0', '#55c8ff': '#b9e1f0', '#4cc2ff': '#bfe4f2',
      '#ffffff': '#69abce', '#f5fdff': '#71b4d3', '#c4f1ff': '#8bc8e0', '#79d9ff': '#a1d2e7',
      '#4ac2ff': '#aedae9', '#2e9fdb': '#82c8e8', '#2388c8': '#8ccfeb', '#2288c8': '#94d3ec',
      '#a8ddff': '#80b9d7',
    });
    const MOTIF_TAURUS_DAY_BASE = recolorSvgUrl(MOTIF_TAURUS, {
      '#a9c1e6': '#568ab4',
      '#8edfff': '#7dcaec', '#4fc0ff': '#91d0ec', '#3badff': '#99c6de',
      '#ffe5a1': '#eecd83', '#ffc657': '#ebc982', '#ffc04d': '#e6c07f',
      '#fff6ed': '#f0b4a4', '#ffd3c0': '#ecb8a8', '#ffc3b4': '#e6b3a6',
      '#ffad88': '#eb9c88', '#ff6b4a': '#dd9380',
      '#d9f6ff': '#81c4e3', '#86dfff': '#96d0e9', '#4ac0ff': '#a4d0e6',
      '#fff4cb': '#debf79', '#ffd77e': '#dfc28c', '#ffca5c': '#dcc291',
      '#fffaf3': '#e0ac9f', '#ffd9c8': '#e5c0b4', '#ffc5b4': '#e2c1b5',
      '#ffd1b6': '#e2a393', '#ff9e78': '#e5b09f', '#ff815c': '#dea797',
      '#9dbce8': '#6a9cc1',
    });
    // The daylight Pleiades thumbnail echoes the blue star at the top-left of
    // Taurus: its blue halo, blue flares, pale-blue bloom and white-hot core
    // are repeated at miniature scale for all ten stars in the box.
    const MOTIF_TAURUS_DAY = editSvgUrl(MOTIF_TAURUS_DAY_BASE, (markup) => {
      const insetStart = markup.lastIndexOf('<g stroke=');
      const stars = [
        [318.5, 44.9, 0.60], [303, 50.2, 0.44], [343.3, 39.5, 0.32], [330.9, 49.2, 0.40],
        [337.1, 25.4, 0.34], [332.1, 30.8, 0.32], [342.5, 32, 0.24], [302.1, 46.7, 0.20],
        [329.7, 23, 0.20], [328.7, 24.4, 0.19],
      ];
      let inset = '<g stroke="#6a9cc1" stroke-opacity=".28" stroke-width=".7">'
        + '<rect x="291" y="11" width="58" height="53" rx="2.5"/></g>';
      for (const [cx, cy, scale] of stars) {
        inset += `<g transform="translate(${cx} ${cy}) scale(${scale}) translate(-52.5 -12)">`
          + '<circle cx="52.5" cy="12" r="11.5" fill="url(#ta-blue)"/>'
          + '<g fill="url(#ta-ray-blue)"><ellipse cx="52.5" cy="12" rx="15" ry="1.35"/><ellipse cx="52.5" cy="12" rx="1.05" ry="10.4"/></g>'
          + '<g opacity=".5"><ellipse cx="52.5" cy="12" rx="7.2" ry=".65" transform="rotate(45 52.5 12)" fill="url(#ta-ray-blue)"/></g>'
          + '<g opacity=".16" fill="url(#ta-ray-blue)"><ellipse cx="52.5" cy="12" rx="12.5" ry="2.7"/><ellipse cx="52.5" cy="12" rx="2.1" ry="9.3"/></g>'
          + '<circle cx="52.5" cy="12" r="8.3" fill="url(#ta-ray-blue)"/>'
          + `<circle cx="52.5" cy="12" r="${Math.max(0.6, 2 * scale)}" fill="#f5fcff" opacity=".97"/></g>`;
      }
      return markup.slice(0, insetStart) + inset + '</g></svg>';
    });
    const MOTIF_TOPBAR_DAY = recolorSvgUrl(MOTIF_TOPBAR, {
      '#91b8ef': '#7dd4f4', '#a9c7f6': '#52c7ef', '#d2e7ff': '#31b5e7', '#f4fbff': '#86e7ff',
      '#e7f5ff': '#44b7e5', '#a9c9f7': '#8fd8f2', '#c2d7fb': '#3b7ca8', '#d5e9ff': '#2a719e',
      '#dff1ff': '#e8fbff', '#f5fbff': '#ffffff',
    });

    // Random starfields are rebuilt from a seed whenever a surface opens. The
    // stars live on jittered grid cells so they stay evenly scattered instead
    // of clumping; a separate roll picks zero, one, or two meteors (65/30/5%).
    const nextSeed = () => {
      const value = new Uint32Array(1);
      if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(value);
      else value[0] = Math.floor(Math.random() * 0xffffffff);
      return value[0] >>> 0;
    };
    const rngFor = (seed) => {
      let state = seed >>> 0;
      return () => {
        state = (state + 0x6d2b79f5) | 0;
        let value = Math.imul(state ^ (state >>> 15), 1 | state);
        value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
        return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
      };
    };
    const n2 = (value) => Math.round(value * 100) / 100;
    const n3 = (value) => Math.round(value * 1000) / 1000;
    const shuffled = (rng, length) => {
      const list = Array.from({ length }, (_, index) => index);
      for (let index = list.length - 1; index > 0; index--) {
        const swap = Math.floor(rng() * (index + 1));
        [list[index], list[swap]] = [list[swap], list[index]];
      }
      return list;
    };
    const sparkPath = (radius) => {
      const arm = n2(radius * 0.27);
      const tip = n2(radius * 0.73);
      return `M0 -${n2(radius)}l${arm} ${tip} ${tip} ${arm}-${tip} ${arm}-${arm} ${tip}-${arm}-${tip}-${tip}-${arm} ${tip}-${arm}z`;
    };
    const starfield = (seed, { width, height, dots, sparkles, cols, rows, boost = 1, light = false }) => {
      const rng = rngFor(seed);
      const cells = shuffled(rng, cols * rows);
      let markup = `<g fill="${light ? '#3b7ca8' : '#b8d2fa'}">`;
      for (let index = 0; index < dots; index++) {
        const cell = cells[index];
        const x = ((cell % cols) + 0.22 + rng() * 0.56) / cols * width;
        const y = (Math.floor(cell / cols) + 0.22 + rng() * 0.56) / rows * height;
        const radius = (0.68 + rng() * 0.5) * boost;
        const edge = radius + 0.4;
        const cx = Math.min(width - edge, Math.max(edge, x));
        const cy = Math.min(height - edge, Math.max(edge, y));
        markup += `<circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(radius)}" opacity="${n2((light ? 0.32 : 0.22) + rng() * (light ? 0.16 : 0.12))}"/>`;
      }
      markup += `</g><g fill="${light ? '#2a719e' : '#c6dbff'}">`;
      for (let index = 0; index < sparkles; index++) {
        const cell = cells[dots + index];
        const x = ((cell % cols) + 0.24 + rng() * 0.52) / cols * width;
        const y = (Math.floor(cell / cols) + 0.24 + rng() * 0.52) / rows * height;
        const radius = (3.45 + rng() * 0.75) * boost;
        const rotate = n2((rng() - 0.5) * 28);
        const edge = radius + 0.5;
        const cx = Math.min(width - edge, Math.max(edge, x));
        const cy = Math.min(height - edge, Math.max(edge, y));
        markup += `<path transform="translate(${n2(cx)} ${n2(cy)}) rotate(${rotate})" d="${sparkPath(radius)}" opacity="${n2((light ? 0.30 : 0.22) + rng() * (light ? 0.14 : 0.09))}"/>`;
      }
      return `${markup}</g>`;
    };
    const dustUrl = (seed, kind, light = false) => {
      const specs = {
        sidebar: [280, 320, 5, 2, 4, 5, 1],
        dialog: [520, 420, 8, 2, 4, 3, 1],
        page: [560, 460, 9, 2, 4, 3, 1],
        compact: [260, 300, 4, 1, 3, 4, 1],
        card: [360, 300, 7, 2, 4, 3, 1.3],
      };
      const [width, height, dots, sparkles, cols, rows, boost] = specs[kind];
      return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">${starfield(seed, { width, height, dots, sparkles, cols, rows, boost, light })}</svg>`);
    };

    const meteorCount = (seed) => {
      const roll = rngFor(seed ^ 0xa53c9e1d)();
      return roll < 0.65 ? 0 : roll < 0.95 ? 1 : 2;
    };
    const meteorHull = [
      ...Array.from({ length: 12 }, (_, index) => [
        Math.cos(index * Math.PI / 6) * 6.6,
        Math.sin(index * Math.PI / 6) * 6.6,
      ]),
      [-75, 13], [-37, 8], [-5, 2], [-58, 10.3], [-46, 8.6], [-32, 6.6], [-20, 4.6],
    ];
    const meteorBounds = (direction, tilt, scale) => {
      const c = Math.cos(tilt) * scale;
      const s = Math.sin(tilt) * scale;
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const [px, py] of meteorHull) {
        const x = px * direction;
        const rx = c * x - s * py;
        const ry = s * x + c * py;
        minX = Math.min(minX, rx);
        maxX = Math.max(maxX, rx);
        minY = Math.min(minY, ry);
        maxY = Math.max(maxY, ry);
      }
      // The hull carries the glow and tail stroke; a small safety rim keeps
      // every rotated/scaled meteor fully inside its box after rasterisation.
      const pad = 3.1;
      return { minX: minX - pad, maxX: maxX + pad, minY: minY - pad, maxY: maxY + pad };
    };
    const meteorMarkup = (seed, width, height, options = {}) => {
      const count = meteorCount(seed);
      if (count === 0 || width < 28 || height < 12) return '';
      const region = options.region ?? { x0: 0, y0: 0, x1: width, y1: height };
      const rw = region.x1 - region.x0;
      const rh = region.y1 - region.y0;
      const axis = rw >= rh ? 'x' : 'y';
      const rng = rngFor(seed ^ 0x85ebca6b);
      const minScale = options.minScale ?? 0.8;
      const maxScale = options.maxScale ?? 1.1;
      const maxTilt = options.maxTilt ?? 17;
      const light = options.light === true;
      const tailColors = light
        ? ['#7dd4f4', '#52c7ef', '#31b5e7', '#86e7ff']
        : ['#91b8ef', '#a9c7f6', '#d2e7ff', '#f4fbff'];
      const tailAlphas = light ? ['0', '.3', '.62', '.96'] : ['0', '.2', '.7', '.98'];
      const haloColor = light ? '#44b7e5' : '#e7f5ff';
      const haloAlpha = light ? '.5' : '.62';
      const haloEdge = light ? '#8fd8f2' : '#a9c9f7';
      const moteColor = light ? '#2c9ac8' : '#d5e9ff';
      const starColor = light ? '#e8fbff' : '#dff1ff';
      const meteors = [];
      for (let index = 0; index < count; index++) {
        const direction = index === 0 ? (rng() < 0.5 ? 1 : -1) : -meteors[0].direction;
        const tilt = (rng() * 2 - 1) * maxTilt * Math.PI / 180;
        let scale = minScale + (maxScale - minScale) * rng();
        let bounds = meteorBounds(direction, tilt, scale);
        let boxWidth = bounds.maxX - bounds.minX;
        let boxHeight = bounds.maxY - bounds.minY;
        for (let tries = 0; tries < 24 && scale > 0.38; tries++) {
          const fits = boxWidth <= rw && boxHeight <= rh
            && (count === 1 || (axis === 'x' ? boxWidth <= rw * 0.5 : boxHeight <= rh * 0.5));
          if (fits) break;
          scale *= 0.86;
          bounds = meteorBounds(direction, tilt, scale);
          boxWidth = bounds.maxX - bounds.minX;
          boxHeight = bounds.maxY - bounds.minY;
        }
        if (boxWidth > rw || boxHeight > rh
          || (count === 2 && (axis === 'x' ? boxWidth > rw * 0.5 : boxHeight > rh * 0.5))) return '';
        meteors.push({ direction, tilt, scale, bounds });
      }
      const placed = [];
      for (let index = 0; index < count; index++) {
        const meteor = meteors[index];
        const bounds = meteor.bounds;
        const span = count === 1 ? 1 : 0.2 + rng() * 0.6;
        const u = (index + (count === 1 ? rng() : span)) / count;
        let x;
        let y;
        if (axis === 'x') {
          const lo = region.x0 - bounds.minX;
          const hi = region.x1 - bounds.maxX;
          x = Math.max(lo, Math.min(hi, region.x0 + rw * u - (bounds.minX + bounds.maxX) / 2));
          const low = region.y0 - bounds.minY;
          const high = region.y1 - bounds.maxY;
          y = low + rng() * (high - low);
        } else {
          const lo = region.y0 - bounds.minY;
          const hi = region.y1 - bounds.maxY;
          y = Math.max(lo, Math.min(hi, region.y0 + rh * u - (bounds.minY + bounds.maxY) / 2));
          const low = region.x0 - bounds.minX;
          const high = region.x1 - bounds.maxX;
          x = low + rng() * (high - low);
        }
        placed.push({ ...meteor, x, y });
      }
      let defs = '<defs>';
      for (let index = 0; index < placed.length; index++) {
        defs += `<linearGradient id="tmb${index}" gradientUnits="userSpaceOnUse" x1="-73" y1="12.3" x2="-4" y2="1.3">`
          + `<stop offset="0" stop-color="${tailColors[0]}" stop-opacity="${tailAlphas[0]}"/><stop offset=".34" stop-color="${tailColors[1]}" stop-opacity="${tailAlphas[1]}"/><stop offset=".72" stop-color="${tailColors[2]}" stop-opacity="${tailAlphas[2]}"/><stop offset="1" stop-color="${tailColors[3]}" stop-opacity="${tailAlphas[3]}"/>`
          + `</linearGradient><radialGradient id="hmb${index}"><stop offset="0" stop-color="${haloColor}" stop-opacity="${haloAlpha}"/><stop offset="1" stop-color="${haloEdge}" stop-opacity="0"/></radialGradient>`;
      }
      defs += '</defs>';
      let bodies = '';
      for (let index = 0; index < placed.length; index++) {
        const meteor = placed[index];
        bodies += `<g transform="translate(${n3(meteor.x)} ${n3(meteor.y)}) rotate(${n3(meteor.tilt * 180 / Math.PI)}) scale(${n3(meteor.direction * meteor.scale)} ${n3(meteor.scale)})">`
          + `<circle r="6.2" fill="url(#hmb${index})"/><path d="M-73 12.3Q-37 7.3 -4 1.3" fill="none" stroke="url(#tmb${index})" stroke-width="1.25" stroke-linecap="round"/>`
          + `<g fill="${moteColor}"><circle cx="-58" cy="10.3" r=".35" opacity=".34"/><circle cx="-46" cy="8.6" r=".3" opacity=".3"/><circle cx="-32" cy="6.6" r=".32" opacity=".3"/><circle cx="-20" cy="4.6" r=".28" opacity=".24"/></g>`
          + `<path d="M0 -5.7C.55-2.35 1.75-1.15 5.1 0C1.75 1.15 .55 2.35 0 5.7C-.55 2.35-1.75 1.15-5.1 0C-1.75-1.15-.55-2.35 0-5.7Z" fill="${starColor}" opacity=".86"/></g>`;
      }
      return defs + bodies;
    };
    const meteorUrl = (seed, width, height, options = {}) => {
      const markup = meteorMarkup(seed, width, height, options);
      if (markup === '') return 'none';
      return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">${markup}</svg>`);
    };
    const topbarTile = (seed, boost = 1, light = false) => svgUrl(
      '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="24" viewBox="0 0 420 24" fill="none">'
      + starfield(seed ^ 0x13579bdf, { width: 420, height: 24, dots: 4, sparkles: 1, cols: 5, rows: 2, boost, light })
      + meteorMarkup(seed, 420, 24, { minScale: 0.74, maxScale: 1.03, light })
      + '</svg>',
    );
    const topbarScene = (seed, width, height, light = false) => {
      const dots = Math.max(6, Math.round(width / 145));
      const sparkles = Math.max(1, Math.round(width / 800));
      return svgUrl(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">`
        + starfield(seed ^ 0x13579bdf, { width, height, dots, sparkles, cols: Math.round(dots * 1.3), rows: 2, boost: 1, light })
        + meteorMarkup(seed, width, height, { minScale: 1.05, maxScale: 1.45, region: { x0: width * 0.13, y0: 0, x1: width * 0.87, y1: height }, light })
        + '</svg>',
      );
    };

    const pair = (light, dark) => ({ light, dark });

    // Replace both neutral ladders with a cool blue-to-ice-white ramp. The
    // theme presenter applies these through the public overrideTokens layer,
    // so every token-derived surface, border and label in the app follows the
    // blue-white palette and restores cleanly when this plugin is disabled.
    const BLUE_NEUTRALS = {
      '00': '#ffffff',
      '50': '#f4f9ff',
      '55': '#eff7ff',
      '60': '#eaf4fe',
      '75': '#e0effc',
      '90': '#d8eafb',
      '100': '#cfe4f7',
      '150': '#c3dbf2',
      '200': '#b7d3ee',
      '250': '#a9c9e8',
      '300': '#9bbfe2',
      '310': '#94b9dd',
      '400': '#7da8cd',
      '500': '#608eb4',
      '550': '#5482a9',
      '600': '#48769d',
      '700': '#375f86',
      '750': '#2e557b',
      '800': '#264b6f',
      '850': '#1d4063',
      '875': '#183858',
      '900': '#14314e',
      '950': '#0c233a',
      '1000': '#061829',
    };

    const THEME_TOKENS = {};
    for (const family of ['neutral-bluish', 'neutral']) {
      for (const [step, value] of Object.entries(BLUE_NEUTRALS)) {
        THEME_TOKENS[`--dsw-static-${family}-${step}`] = pair(value, value);
      }
    }

    Object.assign(THEME_TOKENS, {
      // Application chrome and raised surfaces.
      '--dsw-alias-bg-base': pair('#f1f7ff', '#081c31'),
      '--dsw-alias-bg-layer-1': pair('#f9fcff', '#102a44'),
      '--dsw-alias-bg-layer-2': pair('#f6fbff', '#1b2a4a'),
      '--dsw-alias-bg-layer-3': pair('#eef7ff', '#1b3c5d'),
      '--dsw-alias-bg-overlay': pair('#dcecfb', '#244d70'),
      '--dsw-specific-sidebar-fill': pair('#e4f1fd', '#14213d'),
      '--dsw-specific-sidebar-nav-item-active': pair('#c9e3fb', '#1c476a'),
      '--dsw-specific-sidebar-nav-item-active-accent': pair('#d7eafc', '#224f73'),
      '--dsw-specific-selector': pair('#e3f1fe', '#1c4160'),
      '--dsw-specific-input-major': pair('#ffffff', '#102c46'),
      '--dsw-specific-bubble': pair('#deedff', '#173f61'),
      '--dsw-specific-bubble-highlight': pair('#c7e2fc', '#24557b'),
      '--dsw-alias-button-elevated-fill': pair('#ffffff', '#1b405f'),
      '--dsw-alias-button-floating-fill': pair('#ffffff', '#183a59'),
      '--dsw-alias-button-floating-hover': pair('#e3f1fd', '#204b6f'),

      // Borders: explicit glacier-blue strokes instead of the neutral defaults.
      '--dsw-alias-border-l1': pair('rgba(32, 104, 168, 0.14)', '#355899'),
      '--dsw-alias-border-l2-darkmode-thin': pair('rgba(32, 104, 168, 0.22)', '#4878c7'),
      '--dsw-alias-border-l2': pair('rgba(32, 104, 168, 0.22)', '#4878c7'),
      '--dsw-alias-border-l3': pair('rgba(28, 95, 158, 0.30)', '#6d9df0'),
      '--dsw-alias-border-l4': pair('rgba(24, 88, 148, 0.40)', '#94bdff'),
      '--dsw-alias-border-selected': pair('#2b7ec9', '#b0d3ff'),

      // Hover states, masks and floating surfaces.
      '--dsw-alias-interactive-bg-hover': pair('rgba(23, 99, 170, 0.085)', 'rgba(116, 191, 255, 0.12)'),
      '--dsw-alias-interactive-bg-active': pair('rgba(23, 99, 170, 0.15)', 'rgba(116, 191, 255, 0.20)'),
      '--dsw-alias-interactive-bg-hover-accent': pair('rgba(23, 99, 170, 0.19)', 'rgba(116, 191, 255, 0.28)'),
      '--dsw-alias-interactive-bg-hover-solid': pair('#e1effb', '#1c425f'),
      '--dsw-alias-bg-skeleton': pair('rgba(23, 99, 170, 0.10)', 'rgba(128, 195, 250, 0.14)'),
      '--dsw-alias-bg-mask-1': pair('rgba(5, 28, 54, 0.30)', 'rgba(1, 8, 18, 0.64)'),
      '--dsw-alias-bg-mask-2': pair('rgba(5, 28, 54, 0.16)', 'rgba(1, 8, 18, 0.32)'),
      '--dsw-alias-bg-mask-3': pair('rgba(5, 24, 46, 0.54)', 'rgba(0, 5, 15, 0.60)'),
      '--dsw-menu-surface-fill': pair('rgba(244, 250, 255, 0.86)', 'rgba(11, 37, 61, 0.80)'),
      '--dsw-alias-menu-group-header-fill': pair('rgba(230, 244, 255, 0.96)', 'rgba(16, 45, 72, 0.96)'),

      // Ink and links, tuned to stay comfortable over the blue-tinted paper/night.
      '--dsw-alias-label-primary': pair('#061829', '#f3f9ff'),
      '--dsw-alias-label-secondary': pair('#2d557a', '#b1d2ed'),
      '--dsw-alias-label-tertiary': pair('#386383', '#a3c9e7'),
      '--dsw-alias-label-caption': pair('#3f6b8e', '#96c0df'),
      '--dsw-alias-link': pair('#1f5cb5', '#8dceff'),
      '--dsw-alias-state-business-primary': pair('#1f65b8', '#79c7ff'),

      // Status feedback and toast actions, retuned over the tinted surfaces.
      '--dsw-alias-state-error-primary': pair('#a51d28', '#ffa8ad'),
      '--dsw-alias-state-error-secondary': pair('#ba3b46', '#ffc7c7'),
      '--dsw-alias-state-success-primary': pair('#127049', '#6bdcab'),
      '--dsw-alias-state-success-secondary': pair('#146b47', '#96e9c2'),
      '--dsw-alias-state-warn-label': pair('#754b0d', '#ffd08a'),
      '--dsw-alias-state-warn-primary': pair('#925408', '#ffc266'),
      '--dsw-alias-state-warn-secondary': pair('#8a5715', '#ffd799'),
      '--dsw-alias-toast-action': pair('#d7efff', '#d7efff'),
    });

    // Both plates are inlined by scripts/build_client.py so the installed
    // bundle stays self-contained and works without a network connection.
    const STYLE_TEXT = `
:root {
  --plb-art-night: url("__PLEIADES_NIGHT_DATA_URI__");
  --plb-art-day: url("__PLEIADES_DAY_DATA_URI__");
  --plb-crab-nebula: url("__PLEIADES_CRAB_DATA_URI__");
  --plb-crab-nebula-day: url("__PLEIADES_CRAB_DAY_DATA_URI__");
  --plb-dust-sidebar: ${DUST_SIDEBAR};
  --plb-dust-compact: ${DUST_SIDEBAR};
  --plb-dust-dialog: ${DUST_DIALOG};
  --plb-dust-page: ${DUST_DIALOG};
  --plb-motif-pleiades: ${MOTIF_PLEIADES};
  --plb-motif-taurus: ${MOTIF_TAURUS};
  --plb-motif-topbar: ${MOTIF_TOPBAR};
  --plb-ambient-meteors: none;
  /* Dark settings: keep the current ink-blue at the top and settle gently
     into the deeper #14213d ink toward the bottom. */
  --plb-settings-wash: linear-gradient(
    180deg,
    #1f2a48 0%,
    #1c2844 45%,
    #14213d 100%
  );
  --plb-chrome-sidebar-tint: linear-gradient(
    180deg,
    rgba(68, 130, 181, 0.38) 0%,
    rgba(44, 96, 140, 0.25) 14%,
    rgba(26, 62, 96, 0.12) 30%,
    rgba(13, 35, 60, 0.03) 49%,
    rgba(20, 33, 61, 0) 66%
  );
  --plb-chrome-topbar-tint: radial-gradient(
    80% 190% at 0% 0%,
    rgba(68, 130, 181, 0.38) 0%,
    rgba(46, 99, 144, 0.24) 28%,
    rgba(24, 59, 93, 0.11) 52%,
    rgba(20, 33, 61, 0) 80%
  );
  --plb-workspace-composer-tint: radial-gradient(
    ellipse 58% 128% at 50% 100%,
    rgba(68, 130, 181, 0.22) 0%,
    rgba(44, 96, 140, 0.13) 36%,
    rgba(20, 33, 61, 0) 76%
  );
  /* The DSH 0.4 Plugins workspace has its own inner navigation rail and
     sticky header. They echo the rail and title-band mist in a slightly
     cooler cyan-blue and a slightly softer periwinkle-blue, respectively. */
  --plb-plugin-rail-tint: linear-gradient(
    180deg,
    rgba(64, 140, 184, 0.17) 0%,
    rgba(48, 108, 151, 0.11) 16%,
    rgba(34, 80, 120, 0.055) 34%,
    rgba(24, 57, 94, 0.0175) 54%,
    rgba(20, 33, 61, 0) 70%
  );
  --plb-plugin-bar-tint: radial-gradient(
    92% 220% at 6% 0%,
    rgba(88, 136, 190, 0.175) 0%,
    rgba(68, 108, 162, 0.115) 30%,
    rgba(47, 81, 130, 0.05) 60%,
    rgba(20, 33, 61, 0) 88%
  );
}

/* Daylight keeps the same signs as ink-blue Azure: deeper cyan/sapphire
   halos, warm amber/rose stars and the same soft light arriving from the
   top-left corner. */
body:not([data-ds-dark-theme]) {
  --plb-crab-nebula: var(--plb-crab-nebula-day);
  --plb-motif-pleiades: ${MOTIF_PLEIADES_DAY};
  --plb-motif-taurus: ${MOTIF_TAURUS_DAY};
  --plb-motif-topbar: ${MOTIF_TOPBAR_DAY};
  /* Same sampled blue ramp as the light workspace sidebar, carried further
     down the dialog until it settles into clean white at the bottom. */
  --plb-settings-wash: linear-gradient(
    180deg,
    #c8d7eb 0%,
    #cfdeed 9%,
    #d7e4f2 18%,
    #dfebf9 28%,
    #e7f0fd 40%,
    #f3f9ff 65%,
    #ffffff 100%
  );
  --plb-chrome-sidebar-tint: linear-gradient(
    180deg,
    rgba(56, 116, 163, 0.20) 0%,
    rgba(61, 122, 167, 0.13) 14%,
    rgba(74, 132, 173, 0.075) 30%,
    rgba(104, 151, 186, 0.025) 49%,
    rgba(228, 241, 253, 0) 66%
  );
  --plb-chrome-topbar-tint: radial-gradient(
    80% 190% at 0% 0%,
    rgba(56, 116, 163, 0.22) 0%,
    rgba(70, 130, 173, 0.14) 28%,
    rgba(92, 145, 181, 0.06) 52%,
    rgba(231, 240, 253, 0) 80%
  );
  --plb-workspace-composer-tint: radial-gradient(
    ellipse 58% 128% at 50% 100%,
    rgba(58, 124, 165, 0.24) 0%,
    rgba(83, 143, 182, 0.15) 36%,
    rgba(241, 247, 255, 0) 76%
  );
  --plb-plugin-rail-tint: linear-gradient(
    180deg,
    rgba(63, 139, 174, 0.095) 0%,
    rgba(72, 136, 168, 0.06) 16%,
    rgba(86, 149, 180, 0.0325) 34%,
    rgba(118, 166, 192, 0.012) 54%,
    rgba(241, 247, 255, 0) 70%
  );
  --plb-plugin-bar-tint: radial-gradient(
    92% 220% at 6% 0%,
    rgba(91, 135, 186, 0.11) 0%,
    rgba(80, 128, 178, 0.07) 30%,
    rgba(100, 149, 192, 0.03) 60%,
    rgba(241, 247, 255, 0) 90%
  );
}

/* Quiet star-atlas decoration on the three dark ink-blue surfaces. */
body [data-slot="sidebar"] > div {
  background-image: var(--plb-dust-sidebar), var(--plb-motif-taurus), var(--plb-ambient-meteors), var(--plb-chrome-sidebar-tint);
  background-repeat: repeat, no-repeat, no-repeat, no-repeat;
  background-position: 0 0, right 4px bottom 70px, center center, center center;
  background-size: 280px 320px, min(280px, 96%) auto, 100% 100%, 100% 100%;
}

/* Taurus lives in a bottom-left rectangle of the sidebar. When a long
   workspace/session list reaches that rectangle, repaint it above the list
   with exactly the same star layers and geometry as the sidebar itself.
   The list is masked softly to the dock's top edge; short lists activate
   neither layer, so their resting sidebar is untouched. */
body [data-slot="sidebar"] > div[data-pleiades-taurus-dock] {
  position: relative;
}
body [data-slot="sidebar"] > div[data-pleiades-taurus-dock]::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  background: inherit;
  -webkit-clip-path: inset(var(--plb-taurus-dock-top, 100%) 0 var(--plb-taurus-dock-bottom, 0px) 0);
  clip-path: inset(var(--plb-taurus-dock-top, 100%) 0 var(--plb-taurus-dock-bottom, 0px) 0);
}
body [data-slot="sidebar"] > div[data-pleiades-taurus-dock] [data-pleiades-taurus-scroll] {
  -webkit-mask-image: linear-gradient(
    to bottom,
    #000 0,
    #000 calc(100% - var(--plb-taurus-dock-distance, 0px) - var(--plb-taurus-dock-fade, 56px)),
    transparent calc(100% - var(--plb-taurus-dock-distance, 0px))
  );
  mask-image: linear-gradient(
    to bottom,
    #000 0,
    #000 calc(100% - var(--plb-taurus-dock-distance, 0px) - var(--plb-taurus-dock-fade, 56px)),
    transparent calc(100% - var(--plb-taurus-dock-distance, 0px))
  );
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  /* One extra wheel tick at the bottom must not chain into the outer page
     and let the host re-layout/reset the list back to the top. */
  overscroll-behavior: contain;
}
body [data-slot="sidebar"] > div[data-pleiades-taurus-dock] [data-pleiades-taurus-room] {
  /* The host can add a second, inner scroller at the bottom of the list and
     clip its rows before the outer mask reaches them. Give that inner box its
     own short fade and just enough room for the last row to clear it. */
  overflow-y: auto;
  padding-bottom: calc(var(--plb-taurus-dock-distance, 0px) + var(--plb-taurus-dock-fade, 56px));
  -webkit-mask-image: linear-gradient(
    to bottom,
    #000 0,
    #000 calc(100% - var(--plb-taurus-dock-fade, 56px)),
    transparent 100%
  );
  mask-image: linear-gradient(
    to bottom,
    #000 0,
    #000 calc(100% - var(--plb-taurus-dock-fade, 56px)),
    transparent 100%
  );
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  overscroll-behavior: contain;
}

body :is([role="dialog"][aria-modal="true"], [role="alertdialog"]) {
  background-image: var(--plb-dust-dialog), var(--plb-motif-pleiades), var(--plb-ambient-meteors);
  background-repeat: repeat, no-repeat, no-repeat;
  background-position: 0 0, right 24px bottom 22px, center center;
  background-size: 520px 420px, min(400px, 72%) auto, 100% 100%;
}

/* Settings has its own ink-blue title/header band and left navigation rail;
   layer shooting-star dust across the top and a second star field down the
   rail, so both areas carry the atlas motif alongside the Pleiades body. */
body [role="dialog"][aria-modal="true"][data-shortcut-modal="settings"] {
  background-image: var(--plb-dust-dialog), var(--plb-motif-pleiades), var(--plb-settings-band, none), var(--plb-settings-wash);
  background-repeat: repeat, no-repeat, no-repeat, no-repeat;
  background-position: 0 0, right 24px bottom 22px, center top 14px, center center;
  background-size: 520px 420px, min(400px, 72%) auto, 100% 28px, 100% 100%;
}

body [data-shortcut-modal="settings"] > nav {
  background-image: var(--plb-dust-sidebar), var(--plb-motif-topbar);
  background-repeat: repeat, no-repeat;
  background-position: 0 0, center bottom 24px;
  background-size: 100% auto, 204px auto;
}

/* Carry the same quiet star field inside the two framed conversation
   surfaces: the user's composer card and the assistant's changed-files card.
   The header button paints its own opaque fill, so it repeats the exact same
   layer stack (including its hover/focus fill states) to stay continuous. */
body [data-composer-card],
body [data-changed-files],
body [data-changed-files] > button:first-of-type,
body [data-changed-files] > button:first-of-type:is(:hover, :focus-visible) {
  background-image: var(--plb-dust-dialog), var(--plb-motif-topbar);
  background-repeat: repeat, no-repeat;
  background-position: 0 0, right 24px top 12px;
  background-size: 360px 300px, 220px auto;
}

/* Compact popovers (context meter, date picker, usage cards, …) keep only
   the airy star dust so the large asterism never crosses dense readouts. */
body [role="dialog"]:not([aria-modal="true"]) {
  background-image: var(--plb-dust-compact);
  background-repeat: repeat;
  background-position: 0 0;
  background-size: 260px 300px;
}

/* The Plugins catalogue and the Automation task manager sit on the same
   ink-blue field as the chrome, so carry the sparse star dust onto them. */
body [data-plugin-panel],
body [data-testid="task-manager-page"] {
  background-image: var(--plb-dust-page);
  background-repeat: repeat;
  background-position: 0 0;
  background-size: 560px 460px;
}

/* The plugin header paints its own sticky ink plate; repeat the dust there. */
body [data-plugin-panel] [data-plugin-bar]::before {
  background-image: var(--plb-dust-page);
  background-repeat: repeat;
  background-position: 0 0;
  background-size: 560px 460px;
}

/* DSH 0.4 replaced that pseudo-element plate with an opaque background on
   the bar itself. Paint the dust directly on the new sticky bar so its
   header continues the same star field instead of becoming a plain strip. */
body [data-plugin-panel]:has([data-plugin-body]) [data-plugin-bar] {
  background-image: var(--plb-dust-page), var(--plb-plugin-bar-tint);
  background-repeat: repeat, no-repeat;
  background-position: 0 0, 0 0;
  background-size: 560px 460px, 100% 100%;
}

/* Task detail opens an opaque split pane; give that pane the same calm field. */
body [data-testid="task-manager-page"] aside {
  background-image: var(--plb-dust-page);
  background-repeat: repeat;
  background-position: 0 0;
  background-size: 560px 460px;
}

/* A large, translucent Crab Nebula glow is centred behind the page content.
   The two-thirds-of-page footprint scales with the page, while the asset's wide
   alpha feather lets its outer rim dissolve into the ink-blue base. */
body [data-plugin-panel],
body [data-testid="task-manager-page"] {
  background-image: var(--plb-dust-page), var(--plb-crab-nebula), var(--plb-ambient-meteors);
  background-repeat: repeat, no-repeat, no-repeat;
  background-position: 0 0, center center, center center;
  background-size: 560px 460px, 66.666% auto, 100% 100%;
}

/* DSH 0.4 splits the Plugins page into an inner navigation rail and a
   detail pane. The host moved the main column to the right of that rail,
   so keep the Crab behind that column: align its centre optically by half
   the rail's measured width. On the older single-column page the variable
   stays at zero and the Nebula remains centred on the whole page. */
body [data-plugin-panel] {
  background-position: 0 0, calc(50% + var(--plb-plugin-nebula-shift, 0px)) 50%, center center;
}

/* On the split Plugins workspace, carry a cool upward mist over the new inner
   rail. It is a root layer sized to the measured rail, so the dust and nebula
   above it stay crisp; the header uses the matching periwinkle wash above. */
body [data-plugin-panel]:has([data-plugin-body]) {
  background-image: var(--plb-dust-page), var(--plb-crab-nebula), var(--plb-ambient-meteors), var(--plb-plugin-rail-tint);
  background-repeat: repeat, no-repeat, no-repeat, no-repeat;
  background-position: 0 0, calc(50% + var(--plb-plugin-nebula-shift, 0px)) 50%, center center, 0 0;
  background-size: 560px 460px, 66.666% auto, 100% 100%, var(--plb-plugin-rail-span, 0px) 100%;
}

html[data-windows-titlebar] div:has(> [data-shell-overlay]):has(> [data-shell-bottom])::before {
  background-image: var(--plb-topbar-scene, var(--plb-motif-topbar));
  background-repeat: var(--plb-topbar-repeat, repeat-x);
  background-position: center;
  background-size: var(--plb-topbar-size, auto 100%);
}

/* Dark mode carries a slow left-to-right mist across the title band,
   continuing the rail's light without competing with its stars. */
html[data-windows-titlebar] body div:has(> [data-shell-overlay]):has(> [data-shell-bottom])::before {
  background-image: var(--plb-topbar-scene, var(--plb-motif-topbar)), var(--plb-chrome-topbar-tint);
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%, 100% 100%;
}

/* Let the transcript travel behind the conversation header. Extra top inset
   keeps the resting layout unchanged. Once scrolled, ONE continuous mask
   starts 24px above the header's lower edge and reaches solid 56px below it:
   the upper run is less than half of the lower run. */
body div[data-phase="active"]:has(> [data-slot="conversation.header"]) > [data-slot="conversation.header"],
body div[data-phase="active"]:has(> [data-slot="conversation.header"]) > [data-slot="conversation.header"] header {
  position: relative;
  z-index: 2;
}
body div[data-phase="active"]:has(> [data-slot="conversation.header"]) [data-conversation-scroll] {
  margin-top: calc(-1 * var(--plb-conversation-header-height, 76px));
  padding-top: var(--plb-conversation-header-height, 76px);
}
body div[data-phase="active"]:has(> [data-slot="conversation.header"]) [data-conversation-scroll][data-pleiades-scrolled] {
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent calc(var(--plb-conversation-header-height, 76px) - 24px),
    #000 calc(var(--plb-conversation-header-height, 76px) + 56px)
  );
  mask-image: linear-gradient(
    to bottom,
    transparent calc(var(--plb-conversation-header-height, 76px) - 24px),
    #000 calc(var(--plb-conversation-header-height, 76px) + 56px)
  );
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}

/*
 * Toast surfaces are deliberately dark in both color schemes (see the host
 * Toast primitive). Keep their warning/success glyphs on the light-on-dark
 * ink even when the light palette's text ink is dark.
 */
body > [role="alert"] {
  --dsw-alias-state-warn-label: #ffd08a;
  --dsw-alias-state-success-primary: #6bdcab;
}

/*
 * In dark mode the attachment rail contains a solid error-colored remove
 * control whose glyph uses --dsw-alias-label-on-color. Rebind the error red
 * only in that public slot so the white glyph clears 3:1 while the error meta
 * text still clears 4.5:1 on the blue attachment card.
 */
body[data-ds-dark-theme] [data-slot="conversation.input.attachments"] {
  --dsw-alias-state-error-primary: #f46060;
  --dsw-alias-state-error-secondary: #f46060;
}

/*
 * Paint the whole Conversation root, not only the scrollport: the header,
 * transcript and composer then share one cover-sized plate with no gray bands.
 * The root is identified structurally through the host's public data-slot
 * attributes; the hidden marker comes from this plugin's HOC layer.
 */
div[data-phase]:has(> [data-slot="conversation.header"]):has([data-pleiades-background="night"]) {
  background-color: var(--dsw-alias-bg-base);
  background-image:
    linear-gradient(
      180deg,
      rgba(20, 33, 61, 0.97) 0px,
      rgba(20, 33, 61, 0.82) 58px,
      rgba(20, 33, 61, 0.34) 116px,
      rgba(20, 33, 61, 0) 168px,
      rgba(20, 33, 61, 0) calc(100% - 190px),
      rgba(4, 19, 35, 0.56) calc(100% - 100px),
      rgba(4, 19, 35, 0.82) 100%
    ),
    radial-gradient(
      ellipse 54% 84% at 50% 46%,
      rgba(2, 12, 24, 0.68) 0%,
      rgba(3, 16, 30, 0.56) 42%,
      rgba(3, 16, 30, 0.18) 76%,
      rgba(3, 16, 30, 0) 100%
    ),
    var(--plb-art-night);
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%, 100% 100%, cover;
}

/* The docked composer seat is the bottom bar of the conversation. Stretch the
   fade far up the seat into the starry view, leaving only the last 68px at
   full opacity (about half the old solid span), on the sidebar's ink blue. */
body[data-ds-dark-theme] div[data-phase="active"]:has(> [data-slot="conversation.header"]):has([data-pleiades-background="night"]) [data-composer-seat] {
  background:
    var(--plb-workspace-composer-tint),
    linear-gradient(180deg, rgba(20, 33, 61, 0) 0px, #14213d calc(100% - 68px));
}

/* The daylight composer uses the same fade geometry, ending on the pale
   morning base with a halation of the same azure as its sky. */
body:not([data-ds-dark-theme]) div[data-phase="active"]:has(> [data-slot="conversation.header"]):has([data-pleiades-background="day"]) [data-composer-seat] {
  background:
    var(--plb-workspace-composer-tint),
    linear-gradient(180deg, rgba(241, 247, 255, 0) 0px, #f1f7ff calc(100% - 68px));
}

div[data-phase]:has(> [data-slot="conversation.header"]):has([data-pleiades-background="day"]) {
  background-color: var(--dsw-alias-bg-base);
  background-image:
    linear-gradient(
      180deg,
      rgba(245, 250, 255, 0.97) 0px,
      rgba(245, 250, 255, 0.86) 58px,
      rgba(245, 250, 255, 0.40) 116px,
      rgba(245, 250, 255, 0) 168px,
      rgba(245, 250, 255, 0) calc(100% - 190px),
      rgba(242, 249, 255, 0.52) calc(100% - 100px),
      rgba(242, 249, 255, 0.82) 100%
    ),
    radial-gradient(
      ellipse 62% 92% at 50% 46%,
      rgba(246, 250, 255, 0.88) 0%,
      rgba(242, 248, 255, 0.78) 44%,
      rgba(242, 248, 255, 0.38) 78%,
      rgba(242, 248, 255, 0) 100%
    ),
    var(--plb-art-day);
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%, 100% 100%, cover;
}
`;

    /**
     * Layout-neutral frame layer. Its hidden marker lets the plugin-owned
     * stylesheet select the Conversation root and switch its plate with the
     * active color scheme; the wrapped host content renders once, untouched.
     */
    function PleiadesBackground({ useTheme, children }) {
      const colorScheme = useTheme((snapshot) => snapshot.active.colorScheme);
      return h(
        React.Fragment,
        null,
        h('span', {
          'data-pleiades-background': colorScheme === 'light' ? 'day' : 'night',
          'aria-hidden': 'true',
          style: { display: 'none' },
        }),
        children,
      );
    }

    return {
      inject: ['slots', 'theme'],
      apply(ctx) {
        // Public, disposable theme layer: removes every override on unload/HMR.
        ctx.effect(() => ctx.theme.overrideTokens('@local/pleiades-background', THEME_TOKENS));

        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-pleiades-background-style', '');
          style.textContent = STYLE_TEXT;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        });

        // Re-seed the decorative starfields at mount/open boundaries. Static
        // motifs (Taurus, Pleiades, Crab) keep their identity; only the dust
        // and the optional 0-2 meteors are drawn afresh for the new surface.
        ctx.effect(() => {
          const SELECTORS = [
            '[data-slot="sidebar"] > div',
            '[role="dialog"]',
            '[data-plugin-panel]',
            '[data-testid="task-manager-page"]',
            '[data-composer-card]',
            '[data-changed-files]',
          ].join(',');
          const OWNED = [
            '--plb-dust-sidebar', '--plb-dust-compact', '--plb-dust-dialog', '--plb-dust-page',
            '--plb-motif-topbar', '--plb-ambient-meteors',
            '--plb-topbar-scene', '--plb-topbar-repeat', '--plb-topbar-size', '--plb-settings-band',
            '--plb-plugin-nebula-shift', '--plb-plugin-rail-span',
          ];
          const states = new Map();
          const observedSplitters = new Set();
          const splitterGeometry = new ResizeObserver(() => schedule());
          let frame = 0;
          let lastConversationKey;
          let lastTheme;
          const observer = new ResizeObserver(() => schedule());
          const mutations = new MutationObserver(() => schedule());
          const markScrolled = (element) => {
            if (element.scrollTop > 0.5) element.setAttribute('data-pleiades-scrolled', '');
            else element.removeAttribute('data-pleiades-scrolled');
          };
          const syncScrolled = () => {
            for (const element of document.querySelectorAll('[data-conversation-scroll]')) markScrolled(element);
          };
          const syncConversationHeaderHeight = () => {
            let height = 0;
            for (const root of document.querySelectorAll('div[data-phase="active"]:has(> [data-slot="conversation.header"])')) {
              const header = root.querySelector(':scope > [data-slot="conversation.header"]');
              if (header === null) continue;
              const measured = header.getBoundingClientRect().height;
              if (Number.isFinite(measured)) height = Math.max(height, measured);
            }
            if (height > 0) {
              document.documentElement.style.setProperty('--plb-conversation-header-height', `${Math.round(height * 100) / 100}px`);
            } else {
              document.documentElement.style.removeProperty('--plb-conversation-header-height');
            }
          };
          const onConversationScroll = (event) => {
            const element = event.target;
            if (element instanceof Element && element.matches('[data-conversation-scroll]')) markScrolled(element);
          };
          document.addEventListener('scroll', onConversationScroll, true);
          const clearProps = (element) => {
            for (const name of OWNED) element.style.removeProperty(name);
          };
          const getTopbar = () => (
            document.documentElement.hasAttribute('data-windows-titlebar')
              ? document.querySelector('div:has(> [data-shell-overlay]):has(> [data-shell-bottom])')
              : null
          );
          const kindOf = (element, topbar) => {
            if (element === topbar) return 'topbar';
            if (element.matches('[data-shortcut-modal="settings"]')) return 'settings';
            if (element.matches('[role="alertdialog"], [role="dialog"][aria-modal="true"]')) return 'dialog';
            if (element.matches('[role="dialog"]')) return 'compact';
            if (element.matches('[data-slot="sidebar"] > div')) return 'sidebar';
            if (element.matches('[data-plugin-panel], [data-testid="task-manager-page"]')) return 'page';
            if (element.matches('[data-composer-card]')) return 'composer';
            if (element.matches('[data-changed-files]')) return 'changed';
            return undefined;
          };
          const measure = (element, kind) => {
            const rect = element.getBoundingClientRect();
            let height = rect.height;
            if (kind === 'topbar') {
              const pseudo = parseFloat(getComputedStyle(element, '::before').height);
              const token = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--dsh-windows-titlebar-height'));
              height = Number.isFinite(pseudo) && pseudo > 8 ? pseudo : (Number.isFinite(token) && token > 0 ? token : 36);
            }
            return { width: Math.max(0, Math.round(rect.width)), height: Math.max(0, Math.round(height)) };
          };
          const conversationKey = (element) => {
            const session = element.closest('[data-conversation-session]')?.getAttribute('data-conversation-session') ?? '';
            const content = element.closest('[data-conversation-content]');
            const phase = content?.getAttribute('data-content-phase')
              ?? content?.closest('[data-phase]')?.getAttribute('data-phase')
              ?? '';
            return `${session}|${phase}`;
          };
          const paint = (element, kind, seed, width, height, light) => {
            if (kind === 'topbar') {
              element.style.setProperty('--plb-topbar-scene', topbarScene(seed, width, height, light));
              element.style.setProperty('--plb-topbar-repeat', 'no-repeat');
              element.style.setProperty('--plb-topbar-size', '100% 100%');
            } else if (kind === 'sidebar') {
              element.style.setProperty('--plb-dust-sidebar', dustUrl(seed, 'sidebar', light));
              element.style.setProperty('--plb-ambient-meteors', meteorUrl(seed, width, height, { minScale: 0.8, maxScale: 1.15, light }));
            } else if (kind === 'dialog') {
              element.style.setProperty('--plb-dust-dialog', dustUrl(seed, 'dialog', light));
              element.style.setProperty('--plb-ambient-meteors', meteorUrl(seed, width, height, { minScale: 0.85, maxScale: 1.25, light }));
            } else if (kind === 'page') {
              element.style.setProperty('--plb-dust-page', dustUrl(seed, 'page', light));
              element.style.setProperty('--plb-ambient-meteors', meteorUrl(seed, width, height, { minScale: 0.95, maxScale: 1.4, light }));
            } else if (kind === 'settings') {
              element.style.setProperty('--plb-dust-dialog', dustUrl(seed, 'dialog', light));
              element.style.setProperty('--plb-dust-sidebar', dustUrl(seed ^ 0x2f6e2b1, 'sidebar', light));
              element.style.setProperty('--plb-settings-band', topbarScene(seed ^ 0x7f4a7c15, width, 28, light));
              element.style.setProperty('--plb-motif-topbar', topbarTile(seed ^ 0x5bd1e995, 1, light));
            } else if (kind === 'compact') {
              element.style.setProperty('--plb-dust-compact', dustUrl(seed, 'compact', light));
            } else if (kind === 'composer' || kind === 'changed') {
              element.style.setProperty('--plb-dust-dialog', dustUrl(seed, 'card', light));
              element.style.setProperty('--plb-motif-topbar', topbarTile(seed ^ 0x1b873593, 1.3, light));
            }
          };
          const alignPageNebula = (element, kind, liveSplitters) => {
            if (kind !== 'page' || !element.matches('[data-plugin-panel]')) return;
            const list = element.querySelector('[data-plugin-scroll-list]');
            const navigation = list?.closest('nav');
            const rail = navigation?.parentElement;
            if (!rail) {
              element.style.removeProperty('--plb-plugin-nebula-shift');
              element.style.removeProperty('--plb-plugin-rail-span');
              return;
            }
            liveSplitters.add(rail);
            if (!observedSplitters.has(rail)) {
              observedSplitters.add(rail);
              splitterGeometry.observe(rail);
            }
            const rootBox = element.getBoundingClientRect();
            const railBox = rail.getBoundingClientRect();
            const span = railBox.right - rootBox.left;
            if (!Number.isFinite(span) || span < 0) return;
            const spanValue = `${Math.round(span * 100) / 100}px`;
            const shiftValue = `${Math.round((span / 2) * 100) / 100}px`;
            if (element.style.getPropertyValue('--plb-plugin-rail-span') !== spanValue) {
              element.style.setProperty('--plb-plugin-rail-span', spanValue);
            }
            if (element.style.getPropertyValue('--plb-plugin-nebula-shift') !== shiftValue) {
              element.style.setProperty('--plb-plugin-nebula-shift', shiftValue);
            }
          };
          const scan = () => {
            frame = 0;
            syncScrolled();
            syncConversationHeaderHeight();
            const light = !(document.body?.hasAttribute('data-ds-dark-theme') ?? false);
            if (lastTheme !== undefined && lastTheme !== light) {
              for (const element of states.keys()) {
                observer.unobserve(element);
                clearProps(element);
              }
              states.clear();
              lastConversationKey = undefined;
            }
            lastTheme = light;
            const topbar = getTopbar();
            const candidates = [];
            const liveSplitters = new Set();
            for (const element of document.querySelectorAll(SELECTORS)) {
              const kind = kindOf(element, topbar);
              if (kind !== undefined) candidates.push([element, kind]);
            }
            for (const [element, kind] of candidates) alignPageNebula(element, kind, liveSplitters);
            if (topbar !== null) candidates.push([topbar, 'topbar']);
            const composer = candidates.find(([, kind]) => kind === 'composer');
            if (composer !== undefined) {
              const key = conversationKey(composer[0]);
              if (lastConversationKey !== undefined && key !== lastConversationKey) {
                for (const [element, state] of states) {
                  if (state.kind !== 'topbar' && state.kind !== 'sidebar') continue;
                  state.seed = nextSeed();
                  state.initialized = false;
                  clearProps(element);
                }
              }
              lastConversationKey = key;
            }
            const live = new Set();
            for (const [element, kind] of candidates) {
              live.add(element);
              let state = states.get(element);
              if (state !== undefined && state.kind !== kind) {
                clearProps(element);
                observer.unobserve(element);
                states.delete(element);
                state = undefined;
              }
              if (state === undefined) {
                state = { kind, seed: nextSeed(), initialized: false, width: 0, height: 0 };
                states.set(element, state);
                observer.observe(element);
              }
              const { width, height } = measure(element, kind);
              if (width < 2 || height < 2) continue;
              if (kind === 'composer') {
                const key = conversationKey(element);
                const changedKey = state.key !== undefined && state.key !== key;
                const grew = state.initialized && width > state.width + 0.5;
                if (!state.initialized || changedKey || grew) {
                  state.seed = nextSeed();
                  state.key = key;
                  state.width = width;
                  state.height = height;
                  state.initialized = true;
                  paint(element, kind, state.seed, width, height, light);
                } else if (width < state.width - 0.5) {
                  state.width = width;
                  state.height = height;
                }
              } else if (!state.initialized || (kind !== 'changed' && (width !== state.width || height !== state.height))) {
                state.width = width;
                state.height = height;
                state.initialized = true;
                paint(element, kind, state.seed, width, height, light);
              }
            }
            for (const element of states.keys()) {
              if (live.has(element)) continue;
              observer.unobserve(element);
              clearProps(element);
              states.delete(element);
            }
            for (const rail of observedSplitters) {
              if (liveSplitters.has(rail)) continue;
              splitterGeometry.unobserve(rail);
              observedSplitters.delete(rail);
            }
          };
          function schedule() {
            if (frame !== 0) return;
            frame = requestAnimationFrame(scan);
          }
          mutations.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-ds-dark-theme', 'data-phase', 'data-content-phase', 'data-conversation-session'],
          });
          schedule();
          return () => {
            if (frame !== 0) cancelAnimationFrame(frame);
            observer.disconnect();
            splitterGeometry.disconnect();
            mutations.disconnect();
            document.removeEventListener('scroll', onConversationScroll, true);
            observedSplitters.clear();
            for (const element of document.querySelectorAll('[data-conversation-scroll]')) element.removeAttribute('data-pleiades-scrolled');
            document.documentElement.style.removeProperty('--plb-conversation-header-height');
            for (const element of states.keys()) clearProps(element);
            states.clear();
          };
        });

        // Keep the Taurus rectangle — and every star layer drawn inside it —
        // above a session list that has grown down to the dock. The dock is
        // measured from the live sidebar, so the mask lands exactly on the
        // motif's top edge in both themes and at any window height. A short
        // list never reaches that edge and therefore activates neither layer.
        ctx.effect(() => {
          const DOCK_TOP_OFFSET = 70;
          const MOTIF_RATIO = 240 / 380;
          const FADE = 56;
          let frame = 0;
          let root;
          let scrollNode;
          let roomNode;
          let appliedKey = '';
          let observedRoot = null;
          let observedScroll = null;
          let observedRoom = null;
          let scrollListenerRoot = null;
          const geometry = new ResizeObserver(schedule);
          const mutations = new MutationObserver(schedule);
          const inerted = new Set();

          const releaseShield = () => {
            for (const element of inerted) element.inert = false;
            inerted.clear();
          };

          const applyShield = (dockTop) => {
            const covered = new Set();
            for (const element of scrollNode.querySelectorAll('[role="treeitem"], button, a[href], input, select, textarea, [tabindex]')) {
              const box = element.getBoundingClientRect();
              // Only elements whose own top edge is inside the dock. Using the
              // bottom edge here would also mark a wrapping tree/list container
              // as inert, disabling every visible row (and scrolling) at once.
              if (box.width > 0 && box.height > 0 && box.top >= dockTop - 0.5) covered.add(element);
            }
            for (const element of inerted) {
              if (covered.has(element)) continue;
              element.inert = false;
              inerted.delete(element);
            }
            for (const element of covered) {
              if (element.inert) continue;
              element.inert = true;
              inerted.add(element);
            }
            const focused = document.activeElement;
            if (focused instanceof HTMLElement && focused.closest('[inert]')) focused.blur();
          };

          const removeDock = () => {
            releaseShield();
            if (appliedKey === '') return;
            if (root) {
              root.removeAttribute('data-pleiades-taurus-dock');
              root.style.removeProperty('--plb-taurus-dock-top');
              root.style.removeProperty('--plb-taurus-dock-bottom');
              root.style.removeProperty('--plb-taurus-dock-distance');
              root.style.removeProperty('--plb-taurus-dock-fade');
            }
            if (scrollNode) scrollNode.removeAttribute('data-pleiades-taurus-scroll');
            if (roomNode) roomNode.removeAttribute('data-pleiades-taurus-room');
            appliedKey = '';
          };

          const retarget = () => {
            if (observedRoot === (root ?? null) && observedScroll === (scrollNode ?? null) && observedRoom === (roomNode ?? null)) return;
            geometry.disconnect();
            observedRoot = root ?? null;
            observedScroll = scrollNode ?? null;
            observedRoom = roomNode ?? null;
            if (observedRoot) geometry.observe(observedRoot);
            if (observedScroll) geometry.observe(observedScroll);
            if (observedRoom) geometry.observe(observedRoom);
            if (scrollListenerRoot !== observedRoot) {
              if (scrollListenerRoot) scrollListenerRoot.removeEventListener('scroll', schedule, true);
              scrollListenerRoot = observedRoot;
              if (scrollListenerRoot) scrollListenerRoot.addEventListener('scroll', schedule, { capture: true, passive: true });
            }
          };

          function sync() {
            frame = 0;
            const nextRoot = document.querySelector('[data-slot="sidebar"] > div');
            if (nextRoot !== root) {
              removeDock();
              root = nextRoot ?? undefined;
              scrollNode = undefined;
              roomNode = undefined;
            }
            if (!root) {
              retarget();
              return;
            }

            const tree = root.querySelector('[role="tree"]');
            let nextScroll;
            let nextRoom;
            let hiddenRoom;
            if (tree !== null) {
              // Keep the outermost scrollable ancestor. The host can temporarily
              // expose a second, inner scroller at the bottom of the list;
              // following that switch would reset scrollTop and jump to the top.
              for (let node = tree; node && node !== root; node = node.parentElement) {
                const overflow = getComputedStyle(node).overflowY;
                if ((overflow === 'auto' || overflow === 'scroll') && node.clientHeight > 0) {
                  if (!nextRoom) nextRoom = node;
                  nextScroll = node;
                } else if (overflow === 'hidden' && !hiddenRoom && node.clientHeight > 0 && node.scrollHeight > node.clientHeight) {
                  // The host normally keeps this list wrapper clipped. It only
                  // becomes another scroller after the outer one reaches its
                  // end; if the outer container has no range at all, use this
                  // clipped wrapper as a fallback by letting it scroll itself.
                  hiddenRoom = node;
                }
              }
            }
            if (nextRoom === nextScroll) nextRoom = undefined;
            if (!nextScroll) {
              for (const candidate of root.querySelectorAll('div')) {
                if (candidate.clientHeight < 1) continue;
                const overflow = getComputedStyle(candidate).overflowY;
                if ((overflow === 'auto' || overflow === 'scroll') && candidate.scrollHeight > candidate.clientHeight) {
                  nextScroll = candidate;
                  break;
                }
              }
              nextRoom = undefined;
              hiddenRoom = undefined;
            }
            if (nextScroll && !nextRoom && hiddenRoom && nextScroll.scrollHeight <= nextScroll.clientHeight + 1) {
              nextRoom = hiddenRoom;
            }
            if (nextScroll !== scrollNode || nextRoom !== roomNode) {
              removeDock();
              scrollNode = nextScroll;
              roomNode = nextRoom;
            }
            retarget();
            if (!scrollNode) {
              removeDock();
              return;
            }

            const rootRect = root.getBoundingClientRect();
            const scrollRect = scrollNode.getBoundingClientRect();
            if (rootRect.width < 40 || rootRect.height < 40 || scrollRect.height < 20) {
              removeDock();
              return;
            }

            let treeBottom = 0;
            for (const candidate of root.querySelectorAll('[role="tree"]')) {
              treeBottom = Math.max(treeBottom, candidate.getBoundingClientRect().bottom);
            }
            const motifWidth = Math.min(280, rootRect.width * 0.96);
            const motifHeight = motifWidth * MOTIF_RATIO;
            const dockTop = rootRect.bottom - DOCK_TOP_OFFSET - motifHeight;
            const dockBottomInset = rootRect.bottom - scrollRect.bottom;
            const distance = scrollRect.bottom - dockTop;
            // Compare against the unscrolled content edge: after scrolling the
            // tree upward, its current bottom can be above the dock while the
            // list still reaches into it at rest. Using the scrolled position
            // would drop the dock (and its scroll room) and snap the list back.
            const contentBottom = treeBottom + scrollNode.scrollTop + (roomNode?.scrollTop ?? 0);
            const overlaps = contentBottom > dockTop + 0.5 && distance > 0.5;
            if (!overlaps) {
              removeDock();
              return;
            }

            const values = [
              Math.max(0, dockTop - rootRect.top).toFixed(2),
              Math.max(0, dockBottomInset).toFixed(2),
              distance.toFixed(2),
              FADE,
            ];
            const key = values.join('|');
            if (key !== appliedKey) {
              root.style.setProperty('--plb-taurus-dock-top', `${values[0]}px`);
              root.style.setProperty('--plb-taurus-dock-bottom', `${values[1]}px`);
              root.style.setProperty('--plb-taurus-dock-distance', `${values[2]}px`);
              root.style.setProperty('--plb-taurus-dock-fade', `${values[3]}px`);
              scrollNode.setAttribute('data-pleiades-taurus-scroll', '');
              if (roomNode) roomNode.setAttribute('data-pleiades-taurus-room', '');
              root.setAttribute('data-pleiades-taurus-dock', '');
              appliedKey = key;
            }
            applyShield(dockTop);
          }

          function schedule() {
            if (frame !== 0) return;
            frame = requestAnimationFrame(sync);
          }

          mutations.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class', 'hidden', 'aria-expanded', 'aria-hidden'],
          });
          window.addEventListener('resize', schedule);
          schedule();
          return () => {
            if (frame !== 0) cancelAnimationFrame(frame);
            geometry.disconnect();
            mutations.disconnect();
            window.removeEventListener('resize', schedule);
            if (scrollListenerRoot) scrollListenerRoot.removeEventListener('scroll', schedule, true);
            removeDock();
          };
        });

        // PixelWhale is the built-in layer with order 0. Sitting inside it
        // lets this opaque plate replace the blank-home whale cleanly.
        ctx.slots.inject('conversation.hero.frame', () =>
          ctx.slots.register(
            {
              name: 'conversation.hero.frame',
              id: 'pleiades-background',
              order: 10,
            },
            PleiadesBackground,
          ),
        );
      },
    };
  },
});
