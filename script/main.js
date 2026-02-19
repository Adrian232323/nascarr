import { initNavbar } from './navigation.js';
import { initCounter } from './counter.js';
import PromotionSlider from './promotion-slider.js';


document.addEventListener('DOMContentLoaded', () => {
    
   
    
    if (document.getElementById('navbar')) {
        initNavbar();
    }

 if (document.getElementById('counter')) {
        initCounter();
    }
    const promoSlider = new PromotionSlider('.slider-wrapper');
    });