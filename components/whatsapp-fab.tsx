'use client';

import { motion } from 'framer-motion';

const WA_URL = `https://wa.me/919306196929?text=${encodeURIComponent(
  'Hi Anuj, I visited your portfolio website and would like to discuss a project with you.'
)}`;

export function WhatsAppFab() {
  return (
    <motion.a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.8, type: 'spring', stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-50 flex h-[3.5rem] w-[3.5rem] items-center justify-center rounded-full shadow-[0_8px_32px_rgba(37,211,102,0.35)]"
      style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)' }}
    >
      <span
        className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-25"
        style={{ background: '#25D366' }}
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="relative h-[1.65rem] w-[1.65rem] fill-white"
      >
        <path d="M16.003 3C9.374 3 4 8.374 4 15.003c0 2.225.617 4.312 1.688 6.1L4 29l8.115-1.67A12.956 12.956 0 0 0 16.003 28C22.629 28 28 22.627 28 15.997 28 9.37 22.629 3 16.003 3Zm0 23.6a10.53 10.53 0 0 1-5.358-1.46l-.384-.228-3.98.818.847-3.868-.252-.4A10.545 10.545 0 0 1 5.44 15c0-5.84 4.724-10.6 10.563-10.6S26.565 9.16 26.565 15s-4.722 11.6-10.562 11.6Zm5.8-8.668c-.317-.158-1.878-.926-2.169-1.032-.29-.105-.503-.158-.714.158-.213.316-.82 1.032-.005 1.244-.187.212-.633.263-.95.105-.316-.158-1.335-.492-2.543-1.57-.94-.838-1.575-1.873-1.76-2.188-.184-.316-.02-.487.14-.644.143-.141.316-.369.476-.553.158-.185.21-.316.316-.527.105-.211.053-.396-.027-.554-.078-.158-.713-1.72-.977-2.356-.257-.619-.52-.535-.713-.545l-.608-.01a1.165 1.165 0 0 0-.845.396c-.29.316-1.108 1.085-1.108 2.644s1.134 3.065 1.292 3.277c.158.211 2.232 3.408 5.406 4.778.756.326 1.346.52 1.806.665.758.241 1.45.207 1.996.125.608-.09 1.878-.768 2.143-1.51.264-.741.264-1.378.185-1.51-.079-.131-.29-.211-.607-.37Z" />
      </svg>
    </motion.a>
  );
}
