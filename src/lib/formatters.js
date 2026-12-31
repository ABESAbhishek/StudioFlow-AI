export function slugify(text) {
  return String(text || 'studioflow-release')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'studioflow-release';
}

export function formatTimestamp(isoString) {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '';
  }
}

export function formatFullKitText(kit, meta) {
  if (!kit) return '';

  const divider = '────────────────────────────────────────';
  const lines = [
    'STUDIOFLOW AI — RELEASE MARKETING KIT',
    divider,
  ];

  if (meta) {
    lines.push(
      `Format:   ${meta.format}`,
      `Genre:    ${meta.genre}`,
      `Mood:     ${meta.mood}`,
      `Platform: ${meta.platform}`,
    );
    if (meta.concept) {
      lines.push('', `Concept:  ${meta.concept}`);
    }
    lines.push(divider);
  }

  lines.push('', 'TITLE SUGGESTIONS');
  (kit.titles || []).forEach((title, index) => {
    lines.push(`${index + 1}. ${title}`);
  });

  lines.push('', 'DESCRIPTION', kit.description || '');

  lines.push('', 'HASHTAGS', (kit.hashtags || []).join(' '));

  lines.push('', 'THUMBNAIL TEXT CONCEPTS');
  (kit.thumbnail || []).forEach((thumb, index) => {
    lines.push(`${index + 1}. ${thumb}`);
  });

  if (kit.creative_note) {
    lines.push('', 'CREATIVE DIRECTION', kit.creative_note);
  }

  lines.push('', divider, 'Generated with STUDIOFLOW AI · Powered by Google Gemini');
  return lines.join('\n');
}

export async function copyToClipboard(text) {
  if (!text) return false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea method
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function exportKitAsTxt(kit, meta) {
  const content = formatFullKitText(kit, meta);
  const baseName = kit?.titles?.[0] || meta?.format || 'release-kit';
  const filename = `studioflow-${slugify(baseName)}.txt`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return filename;
}
