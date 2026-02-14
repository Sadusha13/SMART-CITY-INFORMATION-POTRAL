import Image from 'next/image';

export default function SriLankaPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-4 text-center">🇱🇰 Sri Lanka</h1>
      <p className="mb-6 text-lg text-center">
        Sri Lanka, known as the &quot;Pearl of the Indian Ocean,&quot; is a beautiful island nation with a rich cultural heritage, diverse landscapes, and vibrant cities.
      </p>
      <div className="mb-8 flex justify-center">
        <Image src="https://upload.wikimedia.org/wikipedia/commons/1/11/Flag_of_Sri_Lanka.svg" alt="Sri Lanka Flag" width={120} height={80} />
      </div>
      <h2 className="text-2xl font-semibold mb-2">Quick Facts</h2>
      <ul className="mb-6 list-disc list-inside">
        <li>Capital: Sri Jayawardenepura Kotte (Administrative), Colombo (Commercial)</li>
        <li>Population: ~22 million</li>
        <li>Official Languages: Sinhala, Tamil</li>
        <li>Currency: Sri Lankan Rupee (LKR)</li>
        <li>Time Zone: GMT+5:30</li>
      </ul>
      <h2 className="text-2xl font-semibold mb-2">Major Cities</h2>
      <ul className="mb-6 list-disc list-inside">
        <li>Colombo</li>
        <li>Kandy</li>
        <li>Galle</li>
        <li>Jaffna</li>
        <li>Anuradhapura</li>
      </ul>
      <h2 className="text-2xl font-semibold mb-2">Famous Landmarks</h2>
      <ul className="mb-6 list-disc list-inside">
        <li>Sigiriya Rock Fortress</li>
        <li>Temple of the Tooth (Kandy)</li>
        <li>Galle Fort</li>
        <li>Yala National Park</li>
        <li>Adam&apos;s Peak</li>
      </ul>
      <h2 className="text-2xl font-semibold mb-2">Map</h2>
      <div className="flex justify-center">
        <iframe
          title="Sri Lanka Map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=79.6%2C5.8%2C82.0%2C9.9&amp;layer=mapnik"
          width="350"
          height="250"
          style={{ border: 0 }}
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
