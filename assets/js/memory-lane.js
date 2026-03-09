/*
  MEMORY LANE RENDERER
  -------------------------------------------------
  Add/remove image filenames in MEMORY_FILES to control cards.
  Titles are auto-generated from filenames:
  Bachaa_Party.jpg -> Bachaa Party
*/

const MEMORY_FILES = [
  'Amachiiii.JPG',
  'Bachaa_Party.jpg',
  'Bailey_Mania.JPG',
  'Birthday_Reminders.jpg',
  'Cleaning_Services.JPG',
  'Cozy_Comfort.JPG',
  'Curly_Tales.jpg',
  'Desi_Girl_In_Deutschland.JPG',
  'Dhoom_4_Auditions.jpg',
  'Food_Coma.jpeg',
  'Freiburg.jpg',
  'Hello_Madam!.jpg',
  'High_On_Life.jpeg',
  'Kya_Aapke_Toothpaste_Mein_Ointment_Hai?.jpg',
  'Milan_Fashion_Week_Summer_2025_Edition.JPG',
  'New_Year_Old_Us.jpg',
  'No_Captions_Needed.JPG',
  'Old, Who?!.jpg',
  'Pancakes.JPG',
  'Party_Animals.jpg',
  'Pavam_Kutti.jpg',
  'Prague_Morning_Solo_Site_Seeing.jpg',
  'Slayyyyyyy.jpg',
  'Statue_of_Aperol.JPG',
  'Sunshinessss.jpg',
  'Was_it_4-5?.jpg',
  'What_Is_This_Behavior_Pooja?.jpeg',
  'Ye_Kesi_Ladki_Hai!.jpg'
];

const FIT_CONTAIN_FILES = new Set([
  'Bachaa_Party.jpg',
  'Freiburg.jpg',
  'Party_Animals.jpg'
]);

function titleFromFilename(filename) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderMemoryLane() {
  const mount = document.getElementById('memoryTimeline');
  if (!mount) return;

  mount.innerHTML = MEMORY_FILES.map((file, index) => {
    const tilt = ['-2deg', '1deg', '-1deg', '2deg'][index % 4];
    const title = titleFromFilename(file);
    const src = `assets/images/Memories/${encodeURIComponent(file)}`;
    const fitClass = FIT_CONTAIN_FILES.has(file) ? ' fit-contain' : '';

    return `
      <article class="polaroid fade-up" style="--tilt:${tilt};">
        <img class="${fitClass.trim()}" src="${src}" alt="${title}">
        <h3>${title}</h3>
      </article>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', renderMemoryLane);
