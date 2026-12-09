export function validateSceneData(data) {
  const errors = [];
  if (!data || !Array.isArray(data.words) || data.words.length === 0) {
    return ['words 为空'];
  }
  const ids = new Set();
  for (const word of data.words) {
    if (!word.id) errors.push('词缺少 id');
    if (ids.has(word.id)) errors.push(`重复 id: ${word.id}`);
    ids.add(word.id);
    for (const key of ['en', 'zh', 'sticker', 'audio']) {
      if (!word[key]) errors.push(`${word.id} 缺少 ${key}`);
    }
    if (!Array.isArray(word.instances) || word.instances.length === 0) {
      errors.push(`${word.id} 缺少实例`);
      continue;
    }
    for (const [index, inst] of word.instances.entries()) {
      for (const key of ['x', 'y', 'w', 'h']) {
        if (typeof inst[key] !== 'number' || !Number.isFinite(inst[key])) {
          errors.push(`${word.id}[${index}] 的 ${key} 不是数字`);
        }
      }
      if (inst.x < 0 || inst.y < 0 || inst.w <= 0 || inst.h <= 0
        || inst.x + inst.w > 1.001 || inst.y + inst.h > 1.001) {
        errors.push(`${word.id}[${index}] 坐标越界`);
      }
    }
  }
  return errors;
}
