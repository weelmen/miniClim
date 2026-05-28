"use client";

export default function WhatsAppBubble() {
  const handleClick = () => {
    const message = "Bonjour MiniClim! Je souhaite obtenir des informations ou commander un gadget de climatisation.";
    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/21699000000?text=${encodedText}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:p-4 rounded-full shadow-lg active:scale-95 transition-all cursor-pointer group flex items-center justify-center border border-emerald-400/20"
      aria-label="Commander par WhatsApp"
    >
      <svg
        className="w-6 sm:w-7 h-6 sm:h-7 fill-white"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45h.007c5.441 0 9.87-4.414 9.874-9.85.002-2.634-1.02-5.11-2.877-6.97C16.417 1.92 13.947 1.91 12.01 1.91c-5.438 0-9.871 4.414-9.875 9.85-.002 1.541.402 3.041 1.171 4.398l-.982 3.58 3.734-.964zm12.355-7.393c-.3-.15-1.77-.875-2.046-.975-.276-.1-.477-.15-.677.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.265-.467-2.41-1.485-.89-.795-1.49-1.778-1.665-2.078-.175-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.677-1.625-.926-2.225-.244-.589-.493-.51-.677-.52-.175-.008-.375-.01-.575-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.22 5.11 4.52.714.31 1.27.49 1.704.63.717.227 1.37.195 1.887.118.577-.085 1.77-.725 2.02-1.425.25-.7.25-1.3 0-1.425-.075-.125-.275-.2-.575-.35z" />
      </svg>
    </button>
  );
}
