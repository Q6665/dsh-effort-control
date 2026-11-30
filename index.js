/**
 * æŽ¨ç†æ¡£ä½æŽ§åˆ¶ï¼ˆHost ä¾§å·¥å…·æ’ä»¶ï¼‰
 *
 * æä¾›æœåŠ¡ï¼šè¯»å– / ä¿®æ”¹ã€Œå½“å‰ä¼šè¯ã€çš„æŽ¨ç†æ¡£ä½ï¼ˆoff / low / high / maxï¼‰ï¼Œ
 * ä¹Ÿå¯ä»¥æŠŠæ¡£ä½å†™æˆå…¨å±€é»˜è®¤ï¼ˆå½±å“æ–°ä¼šè¯ä¸Žå°šæœªè®°å½•é€‰æ‹©çš„ä¼šè¯ï¼‰ã€‚
 *
 * å®žçŽ°è¦ç‚¹ï¼šDSH çš„æ¨¡åž‹é€‰æ‹©æ˜¯ä¼šè¯å†…çš„ä¸€æ¡ durable äº‹ä»¶ï¼ˆ`model/selection`ï¼‰ï¼Œ
 * ç”± Agent çš„ `model.select()` è¿½åŠ ï¼Œä¸‹ä¸€æ¬¡æ¨¡åž‹è¯·æ±‚å°±ç”Ÿæ•ˆâ€”â€”æ‰€ä»¥è¿™é‡Œä¸æ”¹é…ç½®ã€
 * ä¸é‡å¯ï¼Œåªè¿½åŠ ä¸€æ¬¡é€‰æ‹©ã€‚
 */

/** å¯ç”¨çš„æŽ¨ç†æ¡£ä½ã€‚ */
const LEVELS = ['off', 'low', 'high', 'max']

/** æ¡£ä½è§£é‡Šï¼Œä¾›æ¨¡åž‹åˆ¤æ–­ä½•æ—¶ç”¨å“ªä¸€æ¡£ã€‚ */
const LEVEL_HINTS = {
  off: 'simple tasks that need no reasoning',
  low: 'routine or latency-sensitive tasks',
  high: 'the default balance for most tasks',
  max: 'the hardest quality-first tasks (deep reasoning, audits, writing)',
}

export const name = 'effort-control'
export const inject = ['tools']

/**
 * è¯»å–å½“å‰é€‰æ‹©ï¼›æ²¡æœ‰è®°å½•æ—¶ç”¨ Agent çš„è¿è¡Œæ—¶é»˜è®¤å€¼ã€‚
 * @param {object} agent - å½“å‰ Agentã€‚
 * @returns {{provider: string, model: string, reasoningEffort?: string} | undefined} é€‰æ‹©ã€‚
 */
function selectionOf(agent) {
  const current = agent.model.current()
  return current === undefined ? undefined : { ...current }
}

export function apply(ctx) {
  ctx.tools.register({
    name: 'set_reasoning_effort',
    description:
      'Read or change the reasoning effort of this session\'s model calls. '
      + 'Levels: off (simple tasks, no reasoning), low (routine/latency-sensitive), '
      + 'high (default balance), max (hardest quality-first work). '
      + 'Omit level to only read the current effort. scope=session (default) changes this conversation; '
      + 'scope=default writes the deployment default used by new sessions and by sessions that recorded no choice. '
      + 'A change applies from the next model request.',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        level: {
          type: 'string',
          enum: LEVELS,
          description: 'Target effort. Omit to read the current effort without changing anything.',
        },
        scope: {
          type: 'string',
          enum: ['session', 'default'],
          description: 'session (default) changes only this conversation; default changes the deployment default.',
        },
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        required: ['scope', 'provider', 'model', 'previous', 'current'],
        properties: {
          scope: { type: 'string' },
          provider: { type: 'string' },
          model: { type: 'string' },
          previous: { type: 'string' },
          current: { type: 'string' },
          applied: { type: 'boolean' },
          note: { type: 'string' },
        },
      },
      render: (_args, value) => [{
        type: 'text',
        text: value.applied === true
          ? `æŽ¨ç†æ¡£ä½å·²æ”¹ï¼š${value.previous} â†’ ${value.current}ï¼ˆ${value.scope === 'default' ? 'å…¨å±€é»˜è®¤' : 'æœ¬ä¼šè¯'}ï¼Œä¸‹ä¸€æ¬¡æ¨¡åž‹è¯·æ±‚ç”Ÿæ•ˆï¼‰`
          : `å½“å‰æŽ¨ç†æ¡£ä½ï¼š${value.current}ï¼ˆ${value.provider}/${value.model}${value.note === undefined ? '' : 'ï¼Œ' + value.noto{ï"`ˆWKˆKˆ\Þ[˜È^XÝ]J\™ÜË^XÊHÂˆÛÛœÝYÙ[H^XË˜YÙ[ˆYˆ
YÙ[OOH[™Yš[™Y
H›ÝÈ™]È\œ›ÜŠ	ÜÙ]Ü™X\ÛÛš[™×ÙY™›Ü:g :) yod¹lg¹§ä9.*ˆYÙ[9/&º+çIÊBˆÛÛœÝÝ\œ™[HÙ[XÝ[Û“ÙŠYÙ[
BˆYˆ
Ý\œ™[OOH[™Yš[™Y
H›ÝÈ™]È\œ›ÜŠ	ùodùbcy/&º+çz/æ9¬¨y§"ycëú+îùæ¡9ª(yg¢ú`"y¢êIÊBˆÛÛœÝØÛÜHH\™ÜËœØÛÜHOOH[™Yš[™YÈ	ÜÙ\ÜÚ[Û‰Èˆ\™ÜËœØÛÜBˆÛÛœÝ™]š[Ý\ÈHÝ\œ™[œ™X\ÛÛš[™ÑY™›ÜOOH[™Yš[™YÈ	ØY\\‹YY˜][	ÈˆÝ\œ™[œ™X\ÛÛš[™ÑY™›ÜˆYˆ
\™ÜË›]™[OOH[™Yš[™Y
HÂˆ™]\›ˆÂˆØÛÜKˆ›ÝšY\ŽˆÝ\œ™[œ›ÝšY\‹ˆ[Ù[ˆÝ\œ™[›[Ù[ˆ™]š[Ý\ËˆÝ\œ™[ˆ™]š[Ý\Ëˆ\YYˆ˜[ÙKˆ›ÝNˆU‘SÒS•ÖÜ™]š[Ý\×HOOH[™Yš[™YÈ	ù§*¹¦/¹o#ú`"y¢êy¨hù/cy¥í¹£"yª(yg¢únæ:+©9¨hù¢iú(c	ÈˆU‘SÒS•ÖÜ™]š[Ý\×KˆBˆBˆYˆ
ØÛÜHOOH	ÙY˜][	ÊHÂˆÛÛœÝY˜][ÈH\[ÙˆÝ™Ù]OOH	Ù[˜Ý[Û‰ÈÈÝ™Ù]
	ØYÙ[Y˜][[Ù[	ÊHˆ[™Yš[™YˆYˆ
Y˜][ÈOOH[™Yš[™Y\[ÙˆY˜][ËœØ]™TÙ[XÝ[ÛˆOOH	Ù[˜Ý[Û‰ÊHÂˆ›ÝÈ™]È\œ›ÜŠ	ùodùbcz`ê9ïl¹¬¨y§"y¦­:g,ˆYÙ[Y˜][[Ù[9§#yb¨{ï#9¥è9¬åya¦yaj9l`:næ:+©9¨hÉÊBˆBˆ]ØZ]Y˜][ËœØ]™TÙ[XÝ[ÛŠÂˆ›ÝšY\ŽˆÝ\œ™[œ›ÝšY\‹ˆ[Ù[ˆÝ\œ™[›[Ù[ˆ™X\ÛÛš[™ÑY™›Üˆ\™ÜË›]™[ˆJBˆH[ÙHÂˆYÙ[›[Ù[œÙ[XÝ
Âˆ›ÝšY\ŽˆÝ\œ™[œ›ÝšY\‹ˆ[Ù[ˆÝ\œ™[›[Ù[ˆ™X\ÛÛš[™ÑY™›Üˆ\™ÜË›]™[ˆJBˆBˆ™]\›ˆÂˆØÛÜKˆ›ÝšY\ŽˆÝ\œ™[œ›ÝšY\‹ˆ[Ù[ˆÝ\œ™[›[Ù[ˆ™]š[Ý\ËˆÝ\œ™[ˆ\™ÜË›]™[ˆ\YYˆYKˆ›ÝNˆU‘SÒS•ÖØ\™ÜË›]™[KˆBˆKˆJBŸB