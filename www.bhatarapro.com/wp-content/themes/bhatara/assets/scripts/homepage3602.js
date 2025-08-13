jQuery(document).ready(function($){

    jQuery('.header-right .header-langage-form .elementor-button').on('click', function(e){
        jQuery(this).closest('.header-langage-form').toggleClass('active');
        jQuery('.header-right .elementor-widget-wpml-language-switcher').slideToggle();
    });
    
    jQuery('.header-right .header-search-form .elementor-button').on('click', function(e){
        jQuery(this).closest('.header-search-form').toggleClass('active');
        jQuery('.search-header').slideToggle();
    });
    
    var activeItem = jQuery('.header-right .wpml-ls-current-language .wpml-ls-native').text();
    jQuery('.header-right .header-langage-form .elementor-button-text').html(activeItem);    

    if (isTabletScreen()) {
        jQuery('.title-menu').on('click', function(e){
            jQuery(this).closest('.sub-final').addClass('active');
            jQuery(this).closest('.megamenu-header').addClass('active');            
        });
        jQuery('#has-sub-menu .e-link').on('click', function(e){
            e.preventDefault();
            jQuery(this).closest('.e-n-menu-wrapper').addClass('active e-active');
            jQuery(this).parent().addClass('active');
            jQuery(this).closest('.e-n-menu-wrapper').find('.e-n-menu-content').addClass('e-active');
            jQuery(this).closest('.e-n-menu-wrapper').find('.megamenu-header').addClass('e-active');
        });

        jQuery('.btn-step3').on('click', function(e){
            jQuery(this).removeClass('active');
            jQuery(this).closest('.e-n-menu-content').find('.sub-final.active').removeClass('active');
            jQuery(this).closest('.megamenu-header').removeClass('active');
            jQuery(this).closest('.e-n-menu-content').find('.btn-step2').addClass('active');
            jQuery(this).closest('.e-n-menu-content').find('.title-menu-main').removeClass('active');
        });
        jQuery('.btn-step2').on('click', function(e){
            jQuery(this).closest('.e-n-menu-wrapper').removeClass('active e-active');
            jQuery(this).closest('.megamenu-header').removeAttr('style');
            jQuery( "#has-sub-menu .e-n-menu-dropdown-icon").trigger( "click" );
        });
        jQuery('.title-menu-main').on('click', function(e){
            e.preventDefault();
            jQuery(this).closest('.e-n-menu-content').find('.title-menu-main').removeClass('active');
            jQuery(this).addClass( "active" );
            jQuery(this).closest('.e-n-menu-content').find('.btn-step2').removeClass('active');
            jQuery(this).closest('.e-n-menu-content').find('.btn-step3').addClass('active');
        });
        jQuery('.e-n-menu-toggle').on('click', function(e){
            jQuery( "#show-mb-form-mb").trigger( "click" );
        });
    }
     function isTabletScreen() {
        return window.innerWidth <= 1024;
    }

    jQuery(window).scroll(function(){
      var sticky = $('.elementor-location-header'),
          scroll = $(window).scrollTop();

      if (scroll >= 80) sticky.addClass('fixed');
      else sticky.removeClass('fixed');
    });
    jQuery('.jet-filter select option:contains("Select...")').text('All');
    if (jQuery('.jet-select__control').length) {
        jQuery('.jet-select__control').select2({
            dropdownCssClass: 'laptop-devices-container-dropdown',
            dropdownPosition: 'below',
        });
    }
});
