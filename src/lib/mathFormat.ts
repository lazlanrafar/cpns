export type ParsedPrompt =
  | {
      kind: 'formula';
      lead: string;
      givens: string[];
      expression: string;
    }
  | {
      kind: 'series';
      lead: string;
      tokens: string[];
    }
  | {
      kind: 'compare';
      lead: string;
      leftLabel: string;
      leftExpr: string;
      rightLabel: string;
      rightExpr: string;
      tail: string;
    }
  | {
      kind: 'text';
      text: string;
    };

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapVars(letters: string): string {
  return letters
    .split('')
    .map((ch) => `<var class="m-var">${ch}</var>`)
    .join('');
}

/**
 * Single-pass tokenizer: safely turns math atoms (mixed fractions, square roots,
 * superscripts, variables like 6ab / 8xy, operators) into HTML without ever re-matching tags.
 */
function formatAtoms(raw: string): string {
  const escaped = escapeHtml(raw.trim());
  const atomRe =
    /(\d+)([⅔⅓])|√(\d+(?:,\d+)?)|([²³])|\s*([+−×÷=])\s*|\s*\bdari\b\s*|(\d+)([abxy]{1,2})(?=$|[^A-Za-z])|\b([abxy]{1,2})(?=$|[^A-Za-z])/g;

  return escaped.replace(
    atomRe,
    (
      _full,
      mixedWhole: string | undefined,
      mixedFrac: string | undefined,
      sqrtNum: string | undefined,
      supChar: string | undefined,
      opChar: string | undefined,
      coeff: string | undefined,
      coeffVars: string | undefined,
      soloVars: string | undefined
    ) => {
      if (mixedWhole && mixedFrac) {
        const num = mixedFrac === '⅔' ? '2' : '1';
        return `${mixedWhole}<span class="m-frac m-frac-sm"><span class="m-num">${num}</span><span class="m-den">3</span></span>`;
      }
      if (sqrtNum) {
        return `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-rad-body">${sqrtNum}</span></span>`;
      }
      if (supChar) {
        const exp = supChar === '²' ? '2' : '3';
        return `<sup class="m-sup">${exp}</sup>`;
      }
      if (opChar) {
        return ` <span class="m-op">${opChar}</span> `;
      }
      if (coeff && coeffVars) {
        return `${coeff}${wrapVars(coeffVars)}`;
      }
      if (soloVars) {
        return wrapVars(soloVars);
      }
      // "dari"
      return ' <span class="m-op">×</span> ';
    }
  );
}

/**
 * Render an algebraic/arithmetic expression into textbook HTML with stacked fractions,
 * radical overline bars, superscripts, and clean operator spacing.
 */
export function renderMathHtml(expr: string): string {
  const tokens: { type: 'html' | 'raw'; value: string }[] = [];
  const fracRegex =
    /\(([^()]+)\)\s*\/\s*\(([^()]+)\)|\(([^()]+)\)\s*\/\s*(\d+(?:,\d+)?)|\((\d+)\s*\/\s*(\d+)\)|\b(\d+)\s*\/\s*(\d+)\b/g;

  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = fracRegex.exec(expr)) !== null) {
    if (m.index > last) {
      tokens.push({ type: 'raw', value: expr.slice(last, m.index) });
    }
    const num = m[1] ?? m[3] ?? m[5] ?? m[7];
    const den = m[2] ?? m[4] ?? m[6] ?? m[8];
    const isSmall = !m[1] && !m[3];
    tokens.push({
      type: 'html',
      value: `<span class="m-frac${isSmall ? ' m-frac-sm' : ''}"><span class="m-num">${formatAtoms(num)}</span><span class="m-den">${formatAtoms(den)}</span></span>`
    });
    last = m.index + m[0].length;
  }
  if (last < expr.length) {
    tokens.push({ type: 'raw', value: expr.slice(last) });
  }

  return tokens
    .map((t) => (t.type === 'html' ? t.value : formatAtoms(t.value)))
    .join('');
}

export function parseQuestionPrompt(question: string, subtopic: string): ParsedPrompt {
  const q = question.trim();

  // 1. Numerik - Deret: extract number sequence into visual tiles
  if (subtopic === 'Numerik - Deret') {
    const seqMatch = q.match(/deret\s+([\d.,\s]+?)\s+adalah/i);
    if (seqMatch) {
      const rawSeq = seqMatch[1].trim();
      const tokens = rawSeq
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => (t.includes('..') ? '?' : t));

      if (tokens.length >= 4) {
        const missingCount = tokens.filter((t) => t === '?').length;
        const lead =
          missingCount > 1
            ? 'Tentukan dua bilangan yang tepat untuk melengkapi deret berikut:'
            : 'Tentukan bilangan yang tepat untuk melengkapi deret berikut:';
        return { kind: 'series', lead, tokens };
      }
    }
  }

  // 2. Numerik - Berhitung: extract formula expression into clean display math box
  if (subtopic === 'Numerik - Berhitung') {
    const givenMatch = q.match(
      /^Jika\s+(.+?)\s+dan\s+(.+?),\s+maka\s+(?:nilai|hasil)\s+dari\s+(.+?)\s+adalah/i
    );
    if (givenMatch) {
      return {
        kind: 'formula',
        lead: 'Hitung nilai bentuk aljabar berikut:',
        givens: [givenMatch[1].trim(), givenMatch[2].trim()],
        expression: givenMatch[3].trim()
      };
    }

    const directMatch = q.match(/^(?:Hasil|Nilai)\s+dari\s+(.+?)\s+adalah/i);
    if (directMatch) {
      return {
        kind: 'formula',
        lead: 'Hitung hasil operasi berikut:',
        givens: [],
        expression: directMatch[1].trim()
      };
    }
  }

  // 3. Numerik - Perbandingan: side-by-side P | Q table for direct quantitative definitions
  if (subtopic === 'Numerik - Perbandingan') {
    const cmpMatch = q.match(
      /^Diketahui\s+([A-Za-z])\s*=\s*(.+?)\s+dan\s+([A-Za-z])\s*=\s*(.+?)\.\s*(.+)$/
    );
    if (cmpMatch) {
      return {
        kind: 'compare',
        lead: 'Bandingkan kedua nilai berikut:',
        leftLabel: cmpMatch[1],
        leftExpr: cmpMatch[2].trim(),
        rightLabel: cmpMatch[3],
        rightExpr: cmpMatch[4].trim(),
        tail: cmpMatch[5].trim()
      };
    }

    const eqCmpMatch = q.match(
      /^Diketahui\s+([A-Za-z]²?\s*=\s*[^.]+?)\s+dan\s+([A-Za-z]\s*=\s*[^.]+?)\.\s*(.+)$/
    );
    if (eqCmpMatch) {
      const leftVar = eqCmpMatch[1].trim()[0];
      const rightVar = eqCmpMatch[2].trim()[0];
      return {
        kind: 'compare',
        lead: 'Bandingkan kedua kuantitas berikut:',
        leftLabel: leftVar,
        leftExpr: eqCmpMatch[1].trim(),
        rightLabel: rightVar,
        rightExpr: eqCmpMatch[2].trim(),
        tail: eqCmpMatch[3].trim()
      };
    }
  }

  return { kind: 'text', text: q };
}
