import * as React from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion, AnimatePresence } from 'framer-motion';
import { images } from '@/assets/images';

/**
 * CryptoHeader Component
 * A faithful recreation of the Crypto.com Visa Credit Card Account Header.
 */

interface NavItem {
  id: string;
  label: string;
  href: string;
}
const NAV_ITEMS: NavItem[] = [{
  id: 'home',
  label: 'Home',
  href: '#'
}, {
  id: 'activate',
  label: 'Activate Card',
  href: '#'
}, {
  id: 'easypay',
  label: 'EasyPay',
  href: '#'
}, {
  id: 'help',
  label: 'Help',
  href: '#'
}];
export const CryptoHeader = () => {
  const [activeId, setActiveId] = React.useState('help'); // Matching the original HTML's active state
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const isMobile = useIsMobile();
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  return <header className="relative w-full bg-[#060606] border-b border-[#333] font-sans">
      <div className={cn("max-w-7xl mx-auto h-[90px] flex items-center justify-between", "px-4 md:px-10 lg:px-20")}>
        {/* Brand Logo */}
        <a href="#" className="h-full flex items-center py-2 shrink-0">
          <img
            src={images.logoHeader}
            alt="Crypto.com Visa Signature® Credit Card Account Website"
            className="h-8 max-w-[130px] w-auto object-contain md:h-9 md:max-w-[150px]"
          />
        </a>

        {/* Desktop Navigation */}
        {!isMobile && <nav className="flex-1 h-full">
            <ul className="flex justify-end h-full">
              {NAV_ITEMS.map(item => <li key={item.id} className={cn("relative flex flex-col justify-center px-5 cursor-pointer transition-colors hover:bg-white/5", activeId === item.id && "bg-white/10")} onClick={() => setActiveId(item.id)}>
                  <a href={item.href} className={cn("text-[14px] font-medium whitespace-nowrap", activeId === item.id ? "text-white" : "text-[#dadada] hover:text-white")}>
                    {item.label}
                  </a>
                  {activeId === item.id && <div className="absolute bottom-0 left-0 right-0 h-[1.8px] bg-[#216fff]" />}
                </li>)}
            </ul>
          </nav>}

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center ml-0 md:ml-11">
          {!isMobile && <a href="#" className={cn("hidden md:block bg-[#216fff] text-white text-[16px] font-semibold", "px-10 py-3 rounded-full whitespace-nowrap transition-colors hover:bg-[#1a5ae6]")}>
              Register Now
            </a>}

          {isMobile && <button onClick={toggleMenu} className="p-2 text-white hover:bg-white/10 rounded-full transition-colors" aria-label="Toggle Menu">
              {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobile && isMenuOpen && <>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setIsMenuOpen(false)} className="fixed inset-0 bg-black/20 z-40" />
            <motion.div initial={{
          x: '100%'
        }} animate={{
          x: 0
        }} exit={{
          x: '100%'
        }} transition={{
          type: 'spring',
          damping: 25,
          stiffness: 200
        }} className="fixed right-0 top-0 h-full w-[280px] bg-[#212121] z-50 shadow-2xl flex flex-col">
              <div className="h-[90px] flex items-center justify-between px-6 border-b border-[#333]">
                <span className="font-semibold text-white">Menu</span>
                <button onClick={() => setIsMenuOpen(false)} className="p-1 text-white">
                  <X size={28} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto py-4">
                <ul className="flex flex-col">
                  {NAV_ITEMS.map(item => <li key={item.id}>
                      <button onClick={() => {
                  setActiveId(item.id);
                  setIsMenuOpen(false);
                }} className={cn("w-full flex items-center justify-between px-6 py-4 transition-colors", activeId === item.id ? "bg-white/10 border-l-4 border-[#216fff] text-white" : "text-[#dadada] border-l-4 border-transparent hover:text-white")}>
                        <span className="text-base font-medium">{item.label}</span>
                        <ChevronRight size={18} className="opacity-40" />
                      </button>
                    </li>)}
                </ul>
              </div>

              <div className="p-6 border-t border-[#333]">
                <a href="#" className={cn("block w-full bg-[#216fff] text-white text-center text-[16px] font-semibold", "py-3 rounded-full hover:bg-[#1a5ae6]")}>
                  Register Now
                </a>
              </div>
            </motion.div>
          </>}
      </AnimatePresence>
    </header>;
};