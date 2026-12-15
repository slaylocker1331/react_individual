import { getProgress, getStatus } from '../utils.js';

// Տոկոսը երևում է միայն ամփոփման էջում (showPercent)
function Progress({ steps, showPercent = false }) {
  const percent = getProgress(steps);

  return (
    <div>
      <strong>{getStatus(steps)}</strong>
      {showPercent && (
        <>
          {' '}
          <span>{percent}%</span>
          <progress max="100" value={percent} aria-label="Առաջընթաց" />
        </>
      )}
    </div>
  );
}

export default Progress;
