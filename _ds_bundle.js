/* @ds-bundle: {"format":3,"namespace":"WelfinDesignSystem_9eedb6","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/data-display/Badge.jsx"},{"name":"Card","sourcePath":"components/data-display/Card.jsx"},{"name":"MetricCard","sourcePath":"components/data-display/MetricCard.jsx"},{"name":"StatusDot","sourcePath":"components/data-display/StatusDot.jsx"},{"name":"Input","sourcePath":"components/inputs/Input.jsx"},{"name":"SegmentedControl","sourcePath":"components/inputs/SegmentedControl.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"920d8bdfdab0","components/buttons/IconButton.jsx":"6484d11afbce","components/data-display/Avatar.jsx":"db560a64f5af","components/data-display/Badge.jsx":"7145cfcd3a72","components/data-display/Card.jsx":"2f78e3ccf01b","components/data-display/MetricCard.jsx":"66982d98d0ac","components/data-display/StatusDot.jsx":"81f7f29dff94","components/inputs/Input.jsx":"b18ceeb60f67","components/inputs/SegmentedControl.jsx":"2ca51d8e2a67","ui_kits/platform/AgentConsole.jsx":"656359e82844","ui_kits/platform/Brief.jsx":"225ae5159447","ui_kits/platform/ResearchDesk.jsx":"8ff3f3085939","ui_kits/platform/Shell.jsx":"cdc1d6ed25ad","ui_kits/platform/SignalsFeed.jsx":"0e30603201ee"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WelfinDesignSystem_9eedb6 = window.WelfinDesignSystem_9eedb6 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Welfin Button — the single interactive accent lives here.
 * Soft-mechanical 4px radius, 32px height, uppercase label tracking.
 */
function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  disabled = false,
  full = false,
  children,
  style,
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-xs)',
    fontFamily: 'var(--font-body)',
    fontWeight: 'var(--weight-medium)',
    fontSize: 'var(--label-size)',
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'var(--transition)',
    whiteSpace: 'nowrap',
    width: full ? '100%' : undefined,
    border: '1px solid transparent',
    height: size === 'sm' ? '26px' : 'var(--control-h)',
    padding: size === 'sm' ? '0 var(--space-sm)' : '0 var(--space-md)'
  };
  const variants = {
    primary: {
      background: 'var(--violet)',
      color: 'var(--on-violet)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-structural)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-meta)'
    },
    danger: {
      background: 'transparent',
      color: 'var(--red)',
      border: '1px solid var(--border-structural)'
    }
  };
  const sym = name => /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: size === 'sm' ? 14 : 16
    }
  }, name);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseEnter: e => {
      if (disabled) return;
      if (variant === 'primary') e.currentTarget.style.background = 'var(--violet-bright)';else e.currentTarget.style.background = 'var(--space-3)';
    },
    onMouseLeave: e => {
      if (disabled) return;
      e.currentTarget.style.background = variants[variant].background;
    }
  }, rest), icon && sym(icon), children, iconRight && sym(iconRight));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Welfin IconButton — square 32px ghost control for toolbars and headers.
 */
function IconButton({
  icon,
  size = 'md',
  active = false,
  label,
  style,
  ...rest
}) {
  const dim = size === 'sm' ? 28 : 32;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    style: {
      width: dim,
      height: dim,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid transparent',
      background: active ? 'var(--space-5)' : 'transparent',
      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
      cursor: 'pointer',
      transition: 'var(--transition)',
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.background = 'var(--space-5)';
      e.currentTarget.style.color = 'var(--text-primary)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = active ? 'var(--space-5)' : 'transparent';
      e.currentTarget.style.color = active ? 'var(--text-primary)' : 'var(--text-secondary)';
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: size === 'sm' ? 16 : 18
    }
  }, icon));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
/**
 * Welfin Avatar — square-rounded user/agent chip with hairline border.
 * Falls back to initials. Use `agent` for the violet AI-analyst treatment.
 */
function Avatar({
  src,
  name = '',
  size = 32,
  agent = false,
  style
}) {
  const initials = name.split(' ').map(w => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      flex: 'none',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--outline-variant)',
      background: agent ? 'rgba(94,107,255,0.18)' : 'var(--space-5)',
      color: agent ? 'var(--violet-soft)' : 'var(--text-secondary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      fontFamily: 'var(--font-body)',
      fontSize: size * 0.36,
      fontWeight: 'var(--weight-medium)',
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : agent ? /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: size * 0.56
    }
  }, "smart_toy") : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Badge.jsx
try { (() => {
/**
 * Welfin Badge — small uppercase status pill. Tonal fill + hairline border.
 */
function Badge({
  tone = 'neutral',
  children,
  style
}) {
  const map = {
    neutral: {
      bg: 'var(--space-6)',
      fg: 'var(--text-secondary)',
      bd: 'var(--outline-variant)'
    },
    critical: {
      bg: 'rgba(147,0,10,0.25)',
      fg: 'var(--on-red)',
      bd: 'rgba(147,0,10,0.5)'
    },
    caution: {
      bg: 'rgba(224,115,29,0.15)',
      fg: 'var(--amber)',
      bd: 'rgba(224,115,29,0.4)'
    },
    active: {
      bg: 'rgba(0,177,194,0.15)',
      fg: 'var(--cyan)',
      bd: 'rgba(80,216,233,0.35)'
    },
    accent: {
      bg: 'rgba(94,107,255,0.15)',
      fg: 'var(--violet-soft)',
      bd: 'rgba(94,107,255,0.4)'
    }
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '2px 8px',
      background: map.bg,
      color: map.fg,
      border: `1px solid ${map.bd}`,
      borderRadius: 'var(--radius-xs)',
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      lineHeight: 1,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Welfin Card — primary data panel. Tonal surface, 1px structural border,
 * 8px radius. Optional header divider and top "shimmer" edge for priority.
 */
function Card({
  title,
  icon,
  action,
  shimmer = false,
  padded = true,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-card)',
      borderRadius: 'var(--radius-md)',
      boxShadow: shimmer ? 'var(--shimmer)' : 'none',
      overflow: 'hidden',
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '8px var(--space-md)',
      borderBottom: '1px solid var(--border-divider)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--label-size)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 16
    }
  }, icon), title), action), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: padded ? 'var(--space-md)' : 0
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/StatusDot.jsx
try { (() => {
/**
 * Welfin StatusDot — 6px indicator with a soft glow. The only bright pixels
 * on a calm screen, so reserve for live/positive, caution, and critical.
 */
function StatusDot({
  status = 'active',
  size = 6,
  pulse = false,
  style
}) {
  const map = {
    active: {
      c: 'var(--cyan)',
      g: 'var(--glow-active)'
    },
    caution: {
      c: 'var(--amber-deep)',
      g: 'var(--glow-caution)'
    },
    critical: {
      c: 'var(--red)',
      g: 'var(--glow-critical)'
    },
    idle: {
      c: 'var(--outline-variant)',
      g: 'none'
    }
  }[status];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      borderRadius: '50%',
      background: map.c,
      boxShadow: map.g,
      animation: pulse ? 'welfin-pulse 1.8s ease-in-out infinite' : undefined,
      ...style
    }
  }, /*#__PURE__*/React.createElement("style", null, '@keyframes welfin-pulse{0%,100%{opacity:1}50%{opacity:.4}}'));
}
Object.assign(__ds_scope, { StatusDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/StatusDot.jsx", error: String((e && e.message) || e) }); }

// components/data-display/MetricCard.jsx
try { (() => {
/**
 * Welfin MetricCard — KPI block. Large Manrope 520 value, uppercase label,
 * mono delta line, and a corner status dot.
 */
function MetricCard({
  label,
  value,
  delta,
  deltaTone = 'neutral',
  status,
  style
}) {
  const tone = {
    positive: 'var(--cyan)',
    negative: 'var(--red)',
    caution: 'var(--amber)',
    neutral: 'var(--text-meta)'
  }[deltaTone];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'var(--surface-card)',
      border: '1px solid var(--border-divider)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-md)',
      boxShadow: 'var(--shimmer)',
      overflow: 'hidden',
      ...style
    }
  }, status && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'var(--space-md)',
      right: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.StatusDot, {
    status: status
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--label-size)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      marginBottom: 'var(--space-sm)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-display)',
      fontSize: 'var(--h2-size)',
      letterSpacing: 'var(--h2-track)',
      color: 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums',
      lineHeight: 1
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'var(--space-xs)',
      fontFamily: 'var(--font-data)',
      fontSize: 'var(--data-size)',
      fontVariantNumeric: 'tabular-nums',
      color: tone,
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, delta));
}
Object.assign(__ds_scope, { MetricCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/MetricCard.jsx", error: String((e && e.message) || e) }); }

// components/inputs/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Welfin Input — sunken panel field, 1px border, violet focus glow.
 */
function Input({
  icon,
  value,
  onChange,
  placeholder,
  type = 'text',
  mono = false,
  full = false,
  style,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-sm)',
      height: 'var(--control-h)',
      padding: '0 var(--space-sm)',
      background: 'var(--surface-card)',
      border: `1px solid ${focused ? 'var(--violet)' : 'var(--border-internal)'}`,
      boxShadow: focused ? 'var(--focus-glow)' : 'none',
      borderRadius: 'var(--radius-sm)',
      transition: 'var(--transition)',
      width: full ? '100%' : undefined,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 16,
      color: 'var(--text-muted)'
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      minWidth: 0,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text-primary)',
      fontFamily: mono ? 'var(--font-data)' : 'var(--font-body)',
      fontSize: mono ? 'var(--data-size)' : 'var(--body-md-size)'
    }
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/Input.jsx", error: String((e && e.message) || e) }); }

// components/inputs/SegmentedControl.jsx
try { (() => {
/**
 * Welfin SegmentedControl — sunken track with a raised active segment.
 * Used for time-range and scope switches (1H / 24H / 7D, All / My Team).
 */
function SegmentedControl({
  options,
  value,
  onChange,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      padding: 2,
      gap: 2,
      background: 'var(--surface-sunken)',
      border: '1px solid var(--border-internal)',
      borderRadius: 'var(--radius-sm)',
      ...style
    }
  }, options.map(opt => {
    const val = typeof opt === 'string' ? opt : opt.value;
    const label = typeof opt === 'string' ? opt : opt.label;
    const active = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      onClick: () => onChange && onChange(val),
      style: {
        padding: '0 10px',
        height: 24,
        borderRadius: 'var(--radius-xs)',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-body)',
        fontSize: 11,
        fontWeight: 'var(--weight-medium)',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        transition: 'var(--transition)',
        background: active ? 'var(--surface-raised)' : 'transparent',
        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
        boxShadow: active ? 'var(--shimmer-soft)' : 'none'
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/inputs/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/AgentConsole.jsx
try { (() => {
// Welfin Platform — Agent Console (agentic analyst chat with tool steps).
const {
  Avatar,
  StatusDot,
  Badge,
  Button,
  Input,
  Card
} = window.WelfinDesignSystem_9eedb6;
const STEPS = [{
  icon: 'description',
  label: 'Read 10-Q · risk factors',
  done: true
}, {
  icon: 'query_stats',
  label: 'Pulled 5y revenue + margin series',
  done: true
}, {
  icon: 'forum',
  label: 'Parsed earnings call transcript',
  done: true
}, {
  icon: 'calculate',
  label: 'Ran DCF + comp screen',
  done: true
}];
function ToolSteps() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      margin: '4px 0 12px'
    }
  }, STEPS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-data)',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 15,
      color: 'var(--cyan)'
    }
  }, s.icon), s.label, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 14,
      color: 'var(--cyan)',
      marginLeft: 'auto'
    }
  }, "check"))));
}
function UserMsg({
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560,
      background: 'var(--space-5)',
      border: '1px solid var(--border-structural)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)',
      lineHeight: 1.5
    }
  }, text), /*#__PURE__*/React.createElement(Avatar, {
    name: "Jordan Hale",
    size: 32
  }));
}
function AgentMsg({
  children,
  withSteps
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    agent: true,
    name: "Atlas",
    size: 32
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 620,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 13,
      color: 'var(--text-primary)'
    }
  }, "Atlas"), /*#__PURE__*/React.createElement(StatusDot, {
    status: "active",
    size: 5
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 11,
      color: 'var(--text-meta)'
    }
  }, "Semiconductors analyst")), withSteps && /*#__PURE__*/React.createElement(ToolSteps, null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-secondary)',
      lineHeight: 1.6
    }
  }, children)));
}
function AgentConsole() {
  const [msgs, setMsgs] = React.useState([{
    who: 'user',
    text: 'Brief me on NVIDIA after the earnings call. Is the re-rating justified?'
  }, {
    who: 'agent',
    steps: true,
    body: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 10px'
      }
    }, "Short answer: ", /*#__PURE__*/React.createElement("strong", {
      style: {
        color: 'var(--cyan)'
      }
    }, "yes, but the reason has shifted."), " The beat is already in the price. What the call actually changed is the ", /*#__PURE__*/React.createElement("em", null, "supply timeline"), " \u2014 management retired \"constrained\" entirely and leaned into share defense."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0
      }
    }, "I've drafted a full brief with a $1,420 target (\u224818% upside) and flagged single-customer concentration as the tail risk. Want me to open it or size a position?"))
  }]);
  const [draft, setDraft] = React.useState('');
  const scroller = React.useRef(null);
  const send = () => {
    if (!draft.trim()) return;
    const q = draft.trim();
    setDraft('');
    setMsgs(m => [...m, {
      who: 'user',
      text: q
    }]);
    setTimeout(() => setMsgs(m => [...m, {
      who: 'agent',
      steps: false,
      body: /*#__PURE__*/React.createElement("p", {
        style: {
          margin: 0
        }
      }, "On it \u2014 pulling the latest filings and cross-checking against the desk's open theses. I'll have a confidence-scored read for you in a moment.")
    }]), 500);
  };
  React.useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [msgs]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TopBar, {
    right: /*#__PURE__*/React.createElement(Badge, {
      tone: "accent"
    }, "Atlas \xB7 working")
  }), /*#__PURE__*/React.createElement("div", {
    ref: scroller,
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: 'var(--space-xl) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-xl)'
    }
  }, msgs.map((m, i) => m.who === 'user' ? /*#__PURE__*/React.createElement(UserMsg, {
    key: i,
    text: m.text
  }) : /*#__PURE__*/React.createElement(AgentMsg, {
    key: i,
    withSteps: m.steps
  }, m.body)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      padding: 'var(--space-md) var(--gutter)',
      borderTop: '1px solid var(--border-internal)',
      background: 'var(--space-1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820,
      margin: '0 auto',
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Input, {
    full: true,
    placeholder: "Ask your analyst\u2026",
    value: draft,
    onChange: e => setDraft(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') send();
    },
    style: {
      height: 40
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "arrow_upward",
    onClick: send
  }, "Send"))));
}
window.AgentConsole = AgentConsole;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/AgentConsole.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/Brief.jsx
try { (() => {
// Welfin Platform — Research Brief (analyst-generated reading view).
const {
  Badge,
  StatusDot,
  Avatar,
  Button,
  Card,
  MetricCard
} = window.WelfinDesignSystem_9eedb6;
function Brief() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TopBar, {
    right: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      icon: "share"
    }, "Share"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      icon: "bookmark"
    }, "Save"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--border-internal)',
      padding: '32px var(--gutter)',
      maxWidth: 1080,
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Equity research"), /*#__PURE__*/React.createElement(Badge, {
    tone: "active"
  }, "Conviction 84"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "BRIEF-2049 \xB7 generated 6m ago")), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 520,
      fontSize: 44,
      letterSpacing: '-0.04em',
      lineHeight: 1.1,
      color: 'var(--text-primary)',
      maxWidth: 760
    }
  }, "NVIDIA: post-earnings re-rating holds, but supply is now the only story that matters"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    agent: true,
    name: "Atlas",
    size: 32
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 13,
      color: 'var(--text-primary)'
    }
  }, "Atlas \xB7 Semiconductors analyst"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 11,
      color: 'var(--text-meta)'
    }
  }, "Reviewed 14 sources \xB7 3 filings \xB7 1 earnings transcript")))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1080,
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box',
      padding: 'var(--gutter)',
      display: 'grid',
      gridTemplateColumns: '1fr 300px',
      gap: 'var(--space-xl)'
    }
  }, /*#__PURE__*/React.createElement("article", {
    style: {
      fontFamily: 'var(--font-body)',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderLeft: '2px solid var(--violet)',
      paddingLeft: 16,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--text-primary)'
    }
  }, "We maintain an ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--cyan)'
    }
  }, "overweight"), " view. The earnings beat is priced in; the variant perception is that data-center supply unlocks two quarters earlier than consensus.")), [{
    h: 'What the model saw',
    p: 'Our transcript NLP flagged a 31% increase in supply-confidence language versus the prior call, with management retiring the word "constrained" entirely. Cross-referenced against three component-supplier filings, the timeline is credible.'
  }, {
    h: 'Where consensus is wrong',
    p: 'Sell-side is anchored on a gross-margin ceiling. We read the pricing commentary as a deliberate share-defense posture — margin gives way to volume, and volume is the multiple driver into next cycle.'
  }, {
    h: 'Risks to the thesis',
    p: 'A single-customer concentration remains the tail risk; a pull-forward in hyperscaler capex would invalidate the supply-unlock timing. We size the position accordingly.'
  }].map(s => /*#__PURE__*/React.createElement("section", {
    key: s.h,
    style: {
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 520,
      fontSize: 22,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)',
      margin: '0 0 8px'
    }
  }, s.h), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.6
    }
  }, s.p)))), /*#__PURE__*/React.createElement("aside", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-md)'
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Price target",
    value: "$1,420",
    delta: "\u25B2 +18% upside",
    deltaTone: "positive"
  }), /*#__PURE__*/React.createElement(Card, {
    title: "Key figures"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      rowGap: 10,
      fontFamily: 'var(--font-data)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Rating"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--cyan)'
    }
  }, "Overweight"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Last close"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)'
    }
  }, "1,204.55"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "P/E (fwd)"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)'
    }
  }, "34.2x"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Conviction"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)'
    }
  }, "84 / 100"))), /*#__PURE__*/React.createElement(Card, {
    title: "Linked signals",
    padded: false
  }, ['EARNINGS_DRIFT', 'SUPPLY_UNLOCK', 'INSIDER_CLUSTER'].map((sig, i) => /*#__PURE__*/React.createElement("div", {
    key: sig,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 16px',
      borderBottom: i < 2 ? '1px solid var(--border-internal)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(StatusDot, {
    status: "active"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 12,
      color: 'var(--text-secondary)'
    }
  }, sig))))))));
}
window.Brief = Brief;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/Brief.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/ResearchDesk.jsx
try { (() => {
// Welfin Platform — Research Desk (home dashboard).
const {
  MetricCard,
  Card,
  StatusDot,
  Badge,
  SegmentedControl,
  Avatar,
  Button
} = window.WelfinDesignSystem_9eedb6;
function TelemetryChart() {
  return /*#__PURE__*/React.createElement("div", {
    className: "welfin-grid-bg",
    style: {
      position: 'relative',
      flex: 1,
      minHeight: 0,
      padding: 'var(--space-md)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.18,
      pointerEvents: 'none',
      background: 'radial-gradient(circle at 50% 60%, rgba(94,107,255,0.35) 0%, transparent 70%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      top: 16,
      bottom: 36,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-data)',
      fontSize: 10,
      color: 'var(--outline-variant)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "$5.0B"), /*#__PURE__*/React.createElement("span", null, "$4.8B"), /*#__PURE__*/React.createElement("span", null, "$4.6B"), /*#__PURE__*/React.createElement("span", null, "$4.4B")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '78%',
      marginLeft: 36
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 400 120",
    preserveAspectRatio: "none",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "fill1",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#50d8e9",
    stopOpacity: "0.25"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#50d8e9",
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M0,95 C40,88 70,70 110,74 C150,78 175,48 215,52 C255,56 285,28 325,34 C355,38 380,22 400,18 L400,120 L0,120 Z",
    fill: "url(#fill1)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0,95 C40,88 70,70 110,74 C150,78 175,48 215,52 C255,56 285,28 325,34 C355,38 380,22 400,18",
    fill: "none",
    stroke: "#50d8e9",
    strokeWidth: "2",
    vectorEffect: "non-scaling-stroke"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0,105 C40,100 70,96 110,92 C150,88 175,82 215,80 C255,78 285,62 325,66 C355,69 380,54 400,50",
    fill: "none",
    stroke: "#7a85ff",
    strokeWidth: "1.5",
    opacity: "0.7",
    vectorEffect: "non-scaling-stroke"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 36,
      marginTop: 8,
      paddingTop: 6,
      borderTop: '1px solid var(--border-internal)',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-data)',
      fontSize: 10,
      color: 'var(--outline-variant)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "09:30"), /*#__PURE__*/React.createElement("span", null, "11:00"), /*#__PURE__*/React.createElement("span", null, "12:30"), /*#__PURE__*/React.createElement("span", null, "14:00"), /*#__PURE__*/React.createElement("span", null, "15:30"), /*#__PURE__*/React.createElement("span", null, "16:00")));
}
const AGENTS = [{
  name: 'Atlas',
  task: 'Re-rated NVDA after earnings call transcript',
  time: '2m',
  status: 'active'
}, {
  name: 'Meridian',
  task: 'Flagged duration risk across rates sleeve',
  time: '11m',
  status: 'caution'
}, {
  name: 'Vega',
  task: 'Drafted weekly semis sector brief',
  time: '38m',
  status: 'active'
}, {
  name: 'Cobalt',
  task: 'Backtested mean-reversion on TLT',
  time: '1h',
  status: 'idle'
}];
function ResearchDesk() {
  const [range, setRange] = React.useState('24H');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TopBar, {
    right: /*#__PURE__*/React.createElement(Badge, {
      tone: "active"
    }, "Markets open")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: 'var(--gutter)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 520,
      fontSize: 'var(--h1-size)',
      letterSpacing: 'var(--h1-track)',
      color: 'var(--text-primary)'
    }
  }, "Research desk"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '6px 0 0',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--text-secondary)'
    }
  }, "Your autonomous analysts, briefing in real time")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Net AUM",
    value: "$4.82B",
    delta: "\u25B2 +1.4% today",
    deltaTone: "positive",
    status: "active"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Conviction",
    value: "78",
    delta: "weighted signal score",
    deltaTone: "neutral",
    status: "active"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Open theses",
    value: "12",
    delta: "3 need your review",
    deltaTone: "caution",
    status: "caution"
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Risk flags",
    value: "2",
    delta: "1 critical \xB7 rates",
    deltaTone: "negative",
    status: "critical"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr',
      gap: 'var(--gutter)',
      flex: 1,
      minHeight: 320
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Portfolio telemetry",
    icon: "monitoring",
    padded: false,
    shimmer: true,
    action: /*#__PURE__*/React.createElement(SegmentedControl, {
      options: ['1H', '24H', '7D', '30D'],
      value: range,
      onChange: setRange
    }),
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(TelemetryChart, null)), /*#__PURE__*/React.createElement(Card, {
    title: "Analyst activity",
    icon: "smart_toy",
    padded: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, AGENTS.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: a.name,
    style: {
      display: 'flex',
      gap: 10,
      padding: '12px 16px',
      borderBottom: i < AGENTS.length - 1 ? '1px solid var(--border-internal)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    agent: true,
    name: a.name,
    size: 28
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 12,
      color: 'var(--text-primary)'
    }
  }, a.name), /*#__PURE__*/React.createElement(StatusDot, {
    status: a.status,
    size: 5
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontFamily: 'var(--font-data)',
      fontSize: 11,
      color: 'var(--text-meta)'
    }
  }, a.time)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 3,
      lineHeight: 1.4
    }
  }, a.task)))))))));
}
window.ResearchDesk = ResearchDesk;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/ResearchDesk.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/Shell.jsx
try { (() => {
// Welfin Platform — app shell: fixed sidebar + sticky top bar.
// Mounts DS primitives from the compiled bundle namespace.
const {
  IconButton,
  Avatar,
  Input,
  Button,
  StatusDot
} = window.WelfinDesignSystem_9eedb6;
const WELFIN_NAV = [{
  id: 'desk',
  label: 'Research Desk',
  icon: 'space_dashboard'
}, {
  id: 'signals',
  label: 'Signals',
  icon: 'sensors'
}, {
  id: 'theses',
  label: 'Theses',
  icon: 'target'
}, {
  id: 'reports',
  label: 'Briefs',
  icon: 'description'
}, {
  id: 'analysts',
  label: 'Analysts',
  icon: 'smart_toy'
}, {
  id: 'portfolios',
  label: 'Portfolios',
  icon: 'account_balance'
}];
function SideNav({
  active,
  onNavigate
}) {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      width: 248,
      flex: 'none',
      height: '100%',
      background: 'var(--space-1)',
      borderRight: '1px solid var(--border-structural)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px 0 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '0 16px 24px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 28
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/welfin-mark.svg",
    alt: "",
    style: {
      width: '100%',
      height: '100%'
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 520,
      fontSize: 18,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)'
    }
  }, "Welfin"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 11,
      color: 'var(--text-meta)',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(StatusDot, {
    status: "active",
    size: 5
  }), " desk live"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      padding: '0 8px',
      flex: 1
    }
  }, WELFIN_NAV.map(item => {
    const on = item.id === active;
    return /*#__PURE__*/React.createElement("a", {
      key: item.id,
      href: "#",
      onClick: e => {
        e.preventDefault();
        onNavigate(item.id);
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 12px',
        textDecoration: 'none',
        borderRadius: 'var(--radius-sm)',
        color: on ? 'var(--cyan)' : 'var(--text-secondary)',
        background: on ? 'var(--space-2)' : 'transparent',
        borderRight: on ? '2px solid var(--cyan)' : '2px solid transparent',
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        fontWeight: 500,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        transition: 'var(--transition)'
      },
      onMouseEnter: e => {
        if (!on) {
          e.currentTarget.style.background = 'var(--space-6)';
          e.currentTarget.style.color = 'var(--text-primary)';
        }
      },
      onMouseLeave: e => {
        if (!on) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = 'var(--text-secondary)';
        }
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined",
      style: {
        fontSize: 20
      }
    }, item.icon), item.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "bolt",
    full: true
  }, "Brief me"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 16,
      paddingTop: 16,
      borderTop: '1px solid var(--border-structural)'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Jordan Hale",
    size: 32
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 12,
      color: 'var(--text-secondary)'
    }
  }, "Jordan Hale"))));
}
function TopBar({
  title,
  subtitle,
  right
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 48,
      padding: '0 var(--gutter)',
      flex: 'none',
      borderBottom: '1px solid var(--border-structural)',
      background: 'var(--header-bg)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    icon: "search",
    placeholder: "Search tickers, theses, signals\u2026",
    mono: true,
    style: {
      width: 320,
      height: 30
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, right, /*#__PURE__*/React.createElement(IconButton, {
    icon: "notifications",
    label: "Alerts"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "tune",
    label: "Settings"
  })));
}
function Shell({
  active,
  onNavigate,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100%',
      width: '100%',
      background: 'var(--bg-app)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(SideNav, {
    active: active,
    onNavigate: onNavigate
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
      height: '100%',
      overflow: 'hidden'
    }
  }, children));
}
Object.assign(window, {
  Shell,
  SideNav,
  TopBar,
  WELFIN_NAV
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/platform/SignalsFeed.jsx
try { (() => {
// Welfin Platform — Signals feed: market-signal table + inspector.
const {
  Badge,
  StatusDot,
  SegmentedControl,
  Button,
  Input,
  IconButton,
  Card
} = window.WelfinDesignSystem_9eedb6;
const SIGNALS = [{
  id: 'EARNINGS_DRIFT',
  ticker: 'NVDA',
  src: 'Earnings call NLP',
  sev: 'critical',
  conf: 98,
  owner: 'Atlas',
  t: '2m'
}, {
  id: 'RATE_SHOCK',
  ticker: 'TLT',
  src: 'Macro · FOMC',
  sev: 'critical',
  conf: 91,
  owner: 'Meridian',
  t: '14m'
}, {
  id: 'INSIDER_CLUSTER',
  ticker: 'AAPL',
  src: 'Form 4 filings',
  sev: 'high',
  conf: 84,
  owner: 'Unassigned',
  t: '38m'
}, {
  id: 'GUIDANCE_CUT',
  ticker: 'INTC',
  src: 'Press release',
  sev: 'high',
  conf: 79,
  owner: 'Vega',
  t: '1h'
}, {
  id: 'FLOW_DIVERGENCE',
  ticker: 'XLE',
  src: 'Options flow',
  sev: 'moderate',
  conf: 62,
  owner: 'Unassigned',
  t: '2h'
}, {
  id: 'SENTIMENT_SHIFT',
  ticker: 'TSLA',
  src: 'Social · news',
  sev: 'moderate',
  conf: 58,
  owner: 'Cobalt',
  t: '3h'
}];
const SEV = {
  critical: {
    tone: 'critical',
    dot: 'critical'
  },
  high: {
    tone: 'caution',
    dot: 'caution'
  },
  moderate: {
    tone: 'active',
    dot: 'active'
  }
};
function Row({
  s,
  selected,
  onClick
}) {
  const sev = SEV[s.sev];
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr 110px 90px 1fr 80px',
      alignItems: 'center',
      gap: 8,
      height: 'var(--row-h)',
      padding: '0 16px',
      cursor: 'pointer',
      position: 'relative',
      borderBottom: '1px solid var(--border-internal)',
      background: selected ? 'var(--space-3)' : 'transparent'
    },
    onMouseEnter: e => {
      if (!selected) e.currentTarget.style.background = 'var(--space-3)';
    },
    onMouseLeave: e => {
      if (!selected) e.currentTarget.style.background = 'transparent';
    }
  }, selected && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 2,
      background: 'var(--violet)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 13,
      color: 'var(--text-primary)'
    }
  }, s.id), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 13,
      color: 'var(--text-secondary)'
    }
  }, s.ticker, " \xB7 ", s.src), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(StatusDot, {
    status: sev.dot
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      color: `var(--${sev.dot === 'critical' ? 'red' : sev.dot === 'caution' ? 'amber' : 'cyan'})`
    }
  }, s.sev)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 13,
      color: 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, s.conf, "%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: s.owner === 'Unassigned' ? 'var(--text-muted)' : 'var(--text-secondary)'
    }
  }, s.owner), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 12,
      color: 'var(--text-muted)',
      textAlign: 'right'
    }
  }, s.t));
}
function Inspector({
  s
}) {
  const sev = SEV[s.sev];
  const sevColor = `var(--${sev.dot === 'critical' ? 'red' : sev.dot === 'caution' ? 'amber' : 'cyan'})`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 380,
      flex: 'none',
      background: 'var(--space-3)',
      borderLeft: '1px solid var(--border-structural)',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      background: 'rgba(255,255,255,0.1)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-lg)',
      borderBottom: '1px solid var(--border-internal)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(StatusDot, {
    status: sev.dot
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      color: sevColor
    }
  }, s.sev)), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-data)',
      fontWeight: 520,
      fontSize: 22,
      letterSpacing: '-0.02em',
      color: 'var(--text-primary)'
    }
  }, s.id), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '6px 0 16px',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--text-secondary)',
      lineHeight: 1.5
    }
  }, s.ticker, ": model detected a material move from ", s.src.toLowerCase(), " exceeding the desk's confidence threshold."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    full: true
  }, "Open thesis"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Assign"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-lg)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    title: "Signal confidence",
    shimmer: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 520,
      fontSize: 40,
      letterSpacing: '-0.04em',
      color: 'var(--text-primary)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, s.conf, "%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-data)',
      fontSize: 13,
      color: sevColor
    }
  }, "\u25B2 +12 pts")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 2,
      height: 44,
      marginTop: 14
    }
  }, [20, 25, 22, 30, 28, 35, 40, 68, 84, 98].map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: `${h}%`,
      background: i > 6 ? sevColor : 'var(--outline-variant)',
      opacity: i > 6 ? 0.9 : 0.6,
      borderRadius: 1
    }
  })))), /*#__PURE__*/React.createElement(Card, {
    title: "Context"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '90px 1fr',
      rowGap: 8,
      fontFamily: 'var(--font-data)',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Ticker"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)',
      textAlign: 'right'
    }
  }, s.ticker), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Source"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)',
      textAlign: 'right'
    }
  }, s.src), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Analyst"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)',
      textAlign: 'right'
    }
  }, s.owner), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)'
    }
  }, "Detected"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-primary)',
      textAlign: 'right'
    }
  }, s.t, " ago")))));
}
function SignalsFeed() {
  const [sel, setSel] = React.useState(0);
  const [scope, setScope] = React.useState('all');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TopBar, {
    right: /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-data)',
        fontSize: 12,
        color: 'var(--text-muted)',
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined",
      style: {
        fontSize: 16
      }
    }, "refresh"), "12s ago")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px var(--gutter)',
      borderBottom: '1px solid var(--border-internal)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 520,
      fontSize: 'var(--h1-size)',
      letterSpacing: 'var(--h1-track)',
      color: 'var(--text-primary)'
    }
  }, "Signals"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '6px 0 0',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-muted)'
    }
  }, "Scattered market inputs, normalized into one operating layer")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px var(--gutter)',
      borderBottom: '1px solid var(--border-internal)',
      background: 'var(--space-2)',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Input, {
    icon: "search",
    placeholder: "Filter signals\u2026",
    style: {
      width: 240,
      height: 28
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    icon: "filter_list"
  }, "Severity"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto'
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    options: [{
      value: 'all',
      label: 'All'
    }, {
      value: 'mine',
      label: 'My Desk'
    }, {
      value: 'crit',
      label: 'Critical'
    }],
    value: scope,
    onChange: setScope
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.1fr 1fr 110px 90px 1fr 80px',
      gap: 8,
      padding: '10px 16px',
      borderBottom: '1px solid var(--border-internal)',
      background: 'var(--space-1)',
      fontFamily: 'var(--font-body)',
      fontSize: 10,
      fontWeight: 500,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement("div", null, "Signal"), /*#__PURE__*/React.createElement("div", null, "Ticker \xB7 Source"), /*#__PURE__*/React.createElement("div", null, "Severity"), /*#__PURE__*/React.createElement("div", null, "Conf."), /*#__PURE__*/React.createElement("div", null, "Analyst"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right'
    }
  }, "Updated")), SIGNALS.map((s, i) => /*#__PURE__*/React.createElement(Row, {
    key: s.id,
    s: s,
    selected: i === sel,
    onClick: () => setSel(i)
  }))), /*#__PURE__*/React.createElement(Inspector, {
    s: SIGNALS[sel]
  })));
}
window.SignalsFeed = SignalsFeed;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/platform/SignalsFeed.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.MetricCard = __ds_scope.MetricCard;

__ds_ns.StatusDot = __ds_scope.StatusDot;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

})();
