import Papa from 'papaparse';

export interface LogEntry {
  time: number; // in seconds
  event: string;
  originalTime: string;
  isOnICD?: boolean;
  proccedWF?: boolean;
}

export interface AnalysisResult {
  totalTime: number;
  windfuryProcs: number;
  icdTime: number;
  efficiency: number;
  entries: LogEntry[];
  icdIntervals: { start: number; end: number }[];
}

const parseTime = (timeStr: string): number => {
  // Format: MM:SS.ms (e.g., "00:03.068")
  const [minutesStr, secondsStr] = timeStr.split(':');
  const minutes = parseInt(minutesStr, 10);
  const seconds = parseFloat(secondsStr);
  return minutes * 60 + seconds;
};

export const parseLog = (csvContent: string): AnalysisResult => {
  const parseResult = Papa.parse<string[]>(csvContent, {
    header: false, // The header row is present but we can just skip it or handle it manually
    skipEmptyLines: true,
  });

  const entries: LogEntry[] = [];
  let startTime = Infinity;
  let endTime = -Infinity;

  // Skip header if present
  let startIndex = 0;
  if (parseResult.data.length > 0 && parseResult.data[0][0] === 'Time') {
    startIndex = 1;
  }

  for (let i = startIndex; i < parseResult.data.length; i++) {
    const row = parseResult.data[i];
    if (row.length < 2) continue;

    const timeStr = row[0];
    const eventStr = row[1];

    if (!timeStr || !eventStr) continue;

    try {
      const time = parseTime(timeStr);
      if (time < startTime) startTime = time;
      if (time > endTime) endTime = time;

      entries.push({
        time,
        event: eventStr,
        originalTime: timeStr,
      });
    } catch (e) {
      console.warn('Failed to parse row:', row, e);
    }
  }

  if (entries.length === 0) {
    return {
      totalTime: 0,
      windfuryProcs: 0,
      icdTime: 0,
      efficiency: 0,
      entries: [],
      icdIntervals: [],
    };
  }

  // Calculate metrics
  // Windfury ICD is 3 seconds.
  // We need to find when it procs.
  // "Windfury Attack" in event string.

  const icdDuration = 3.0;
  const icdIntervals: { start: number; end: number }[] = [];
  let lastProcTime = -Infinity;
  let windfuryProcs = 0;

  // Sort entries by time just in case, though logs are usually sorted
  entries.sort((a, b) => a.time - b.time);

  // Re-calculate start/end based on sorted entries
  startTime = entries[0].time;
  endTime = entries[entries.length - 1].time;
  const totalTime = endTime - startTime;

  // First pass: Identify WF procs and build ICD intervals
  for (const entry of entries) {
    if (entry.event.includes('Windfury Attack')) {
      if (entry.time >= lastProcTime + icdDuration - 0.001) { // Tolerance for floating point
         windfuryProcs++;
         lastProcTime = entry.time;
         icdIntervals.push({ start: entry.time, end: entry.time + icdDuration });
      }
    }
  }

  // Second pass: Mark events as on ICD or not, and check if Melee procced WF
  for (const entry of entries) {
      // Check if this entry time falls within any ICD interval
      const onICD = icdIntervals.some(interval => entry.time > interval.start && entry.time < interval.end);
      entry.isOnICD = onICD;

      if (entry.event.includes('Melee') || entry.event.includes('Stormstrike')) {
        // Check if any ICD interval starts shortly after this attack (within 100ms)
        // This indicates this attack triggered the WF proc
        const triggeredProc = icdIntervals.some(interval => 
            interval.start >= entry.time && interval.start <= entry.time + 0.1
        );
        entry.proccedWF = triggeredProc;
      }
  }

  // Calculate total ICD time (handling overlaps if any, though our logic prevents overlaps > 3s, 
  // but we should just sum 3s * count? 
  // No, because the last interval might go past the end of the fight?
  // The prompt says "wf_on_cd / total_time".
  // Usually "total_time" is the fight duration.
  // If the last proc is at 99s and fight ends at 100s, is the ICD "active" for 1s or 3s?
  // Usually efficiency implies "time spent on cooldown". The cooldown exists regardless of fight end.
  // However, you can't utilize the cooldown after the fight ends.
  // But for "efficiency of usage", maybe we clamp to fight end?
  // Let's clamp to endTime for the "uptime" metric, but usually ICD efficiency is about how often you proc it.
  
  // Let's calculate strict summation of 3s intervals first.
  // But wait, if we just do count * 3, that's easy.
  // Is it possible to have overlaps?
  // With the logic `if (time >= lastProcTime + 3)` we ensure no overlaps.
  
  // Let's refine the "Total Time".
  // Is it (last event - first event)? Yes.
  
  let icdTime = 0;
  for (const interval of icdIntervals) {
      // Clamp end to fight end?
      // If I proc at 99s, and fight ends at 100s.
      // Was the ICD "used" efficiently?
      // If I calculate efficiency as (Time on CD) / (Total Time),
      // And I count 3s for the last proc, I might get > 100% efficiency if I'm lucky?
      // No, because max procs is TotalTime/3.
      // So 3 * Procs <= TotalTime (roughly).
      
      // Let's NOT clamp for now, unless it exceeds total time significantly.
      // Actually, standard practice for "uptime" is usually clamped to combat duration.
      // Let's clamp.
      
      const start = Math.max(interval.start, startTime);
      const end = Math.min(interval.end, endTime);
      if (end > start) {
          icdTime += (end - start);
      }
      
      // Wait, if I clamp, then a proc at the very end contributes almost nothing to "efficiency"?
      // If efficiency = "Time ICD was active" / "Total Time".
      // If I proc at 0.0, ICD is 0-3.
      // If I proc at 3.1, ICD is 3.1-6.1.
      // If fight ends at 10.
      // Total time 10.
      // ICD time = 3 + 3 + ...
      
      // Let's look at the prompt again: "efficiency of icd usage, by calculating wf_on_cd / total_time"
      // If I just sum 3s per proc, it's the theoretical max uptime.
      // If I clamp, it's the actual uptime during the logged window.
      // I will clamp to be safe and accurate to the "log duration".
  }
  
  // Actually, let's look at the intervals.
  // If the log ends at 100s, but the last event is at 100s.
  // The "fight" might technically continue or stop there.
  // I will use the `endTime` (last event time) as the fight end.
  // And I will clamp the ICD intervals to this endTime.
  // This prevents >100% efficiency.
  
  // Re-evaluating the loop for icdTime with clamping:
  icdTime = 0;
  for (const interval of icdIntervals) {
      const effectiveEnd = Math.min(interval.end, endTime);
      if (effectiveEnd > interval.start) {
          icdTime += (effectiveEnd - interval.start);
      }
  }

  const efficiency = totalTime > 0 ? icdTime / totalTime : 0;

  return {
    totalTime,
    windfuryProcs,
    icdTime,
    efficiency,
    entries,
    icdIntervals,
  };
};
