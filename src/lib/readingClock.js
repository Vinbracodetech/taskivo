// Foreground-only reading clock. Do not credit time spent suspended or hidden.
export const READING_DURATION_MS=120000;
export function advanceReading(remaining,previous,now,foreground){
 const delta=previous===null?0:now-previous;
 return {remaining:foreground&&delta>=0&&delta<=1500?Math.max(0,remaining-delta):remaining,previous:foreground?now:null};
}
export function readProgress(key,storage){
 try{const raw=storage.getItem(key);if(raw===null)return READING_DURATION_MS;const value=Number(raw);return Number.isFinite(value)&&value>=0&&value<=READING_DURATION_MS?value:READING_DURATION_MS;}catch{return READING_DURATION_MS;}
}
