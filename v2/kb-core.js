/* Сборка итогового дерева из 12 разделов из частей window.SYSTEM_LAB_KB_PARTS */
window.SYSTEM_LAB_KB = (() => {
  'use strict';

  const parts = window.SYSTEM_LAB_KB_PARTS || {};
  const order = [
    'profession',
    'requirements',
    'docs',
    'databases',
    'api',
    'security',
    'architecture',
    'aiMl',
    'aiSolution',
    'aiProduct',
    'sdd',
    'fintech'
  ];

  const blocks = order.map(key => {
    const block = parts[key];
    if (!block || !Array.isArray(block.groups)) {
      throw new Error('System Lab KB: не загружена часть раздела «' + key + '»');
    }
    return block;
  });

  return { blocks };
})();
