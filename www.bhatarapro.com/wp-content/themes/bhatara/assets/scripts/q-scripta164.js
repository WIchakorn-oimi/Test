jQuery(function($) {
    var page = 1;
    var loading = false;
    var $window = $(window);
    var $content = $('.listings');
    var $postType = $content.attr('data-posttype');
    var $maxPages =  $(".q-listings").attr('data-max');
    var $loadMore = $('.q-listings .loadmore');

    //Video
    var $contentVideo = $('.video-playlist');
    var $loadMoreVideo = $('.video-playlist .loadmore');

    //Gallery
    var loadingGallery = false;
    var $contentGallery = $('.mansory-gallery');
    var $loadMoreGallery = $('.gallery-man .loadmore');

    $window.scroll(function() {
        if( $content.length ) {
            var contentBottom =$loadMore.offset().top + $loadMore.height();
            if( $window.scrollTop() + $window.height() > contentBottom - 100 ) {
                loadMorePosts();
            }
        }

        if( $contentVideo.length ) {
            var contentBottom =$loadMoreVideo.offset().top + $loadMoreVideo.height();
            if( $window.scrollTop() + $window.height() > contentBottom - 100 ) {
                loadMoreVideos();
            }
        }
        
        if( $contentGallery.length ) {
            var contentBottom =$loadMoreGallery.offset().top + $loadMoreGallery.height();
            if( $window.scrollTop() + $window.height() > contentBottom - 100 ) {
                loadMoreGallery()
            }
        }
    });

    function loadMoreGallery() {
        if( loadingGallery ) {
            return;
        }
        loadingGallery = true;

        if(jQuery(".mansory-gallery .image-popup-vertical-fit:hidden").length > 0) {
            $loadMoreGallery.addClass("active");
            setTimeout(function(){
                jQuery(".mansory-gallery .image-popup-vertical-fit:hidden").slice(0, 6).removeClass('hidden');
                loadingGallery = false;
                GalleryMasonry();
            },500);
        }else {
            loadingGallery = true;
            setTimeout(function(){
                $loadMoreGallery.removeClass("active");
            },1000);
        }
    }

    function loadMoreVideos() {
        if( loading ) {
            return;
        }
        loading = true;

        if(jQuery(".video-playlist .video-list .item:hidden").length > 0) {
            setTimeout(function(){
                $loadMoreVideo.addClass("active");
                jQuery(".video-playlist .video-list .item:hidden").slice(0, 3).slideDown();
                loading = false;
            },500);
        }else {
            loading = true;
            setTimeout(function(){
                $loadMoreVideo.removeClass("active");
            },1000);
        }
    }

    function loadMorePosts() {
        if( loading ) {
            return;
        }
        loading = true;
        page++;
        $.ajax({
            url: ajaxurl,
            type: 'post',
            data: {
                action: 'load_more_posts',
                page: page,
                postType: $postType,
            },
            beforeSend: function() {
                // Show loading indicator or disable elements here
                $loadMore.addClass("active");
                
            },
            success: function(response) {
                if (response != '') {
                    $content.append(response);
                    loading = false;
                } else {
                    loading = true;
                }
            },
            complete: function() {
                // Hide loading indicator or enable elements here
                $loadMore.removeClass("active");
            }
        });
    }

    //Tabs click
    jQuery(document).ready(function(){
        jQuery(document).on('click', '#tabs-cat-scroll > .e-con-inner >.elementor-element:not(.fake-select-mb) a.elementor-button', function(e) {
            e.preventDefault();
            var container = jQuery(this).closest(".elementor-widget-button").parent();
            if(!container.hasClass("active")) {
                jQuery("#tabs-cat-scroll>.e-con-inner>.elementor-element .elementor-element").removeClass("active");
                container.addClass("active");
            }
        });

        if (isMobileScreen()) {
            // Execute code for mobile screens
            jQuery(document).on('click', '#tabs-cat-scroll .fake-select-mb a.elementor-button', function(e) {
                e.preventDefault();
                var container = jQuery(this).closest(".elementor-widget-button").parent();
    
                if(!container.hasClass("active")) {
                    container.addClass("active");
                    jQuery("#tabs-cat-scroll > .e-con-inner >.elementor-element:not(.fake-select-mb)>.elementor-element").show();
                }else {
                    container.removeClass("active");
                    jQuery("#tabs-cat-scroll > .e-con-inner >.elementor-element:not(.fake-select-mb)>.elementor-element").hide();
                }
            });
    
            jQuery(document).on('click', '#tabs-cat-scroll > .e-con-inner >.elementor-element:not(.fake-select-mb) .elementor-element a.elementor-button', function(e){
                jQuery("#tabs-cat-scroll .fake-select-mb a.elementor-button .elementor-button-text").trigger( "click" );
                jQuery("#tabs-cat-scroll .fake-select-mb a.elementor-button .elementor-button-text").text(jQuery(this).text());
            });
        }
    });

    jQuery(document).ready(function(){
        jQuery('.custom-youtube-lightbox').each(function(index) {
            jQuery(this).magnificPopup({
                type: 'iframe',
                mainClass: 'mfp-fade',
                preloader: false,
            });
        });
    });

    //Masonry gallery
    GalleryMasonry();
    function GalleryMasonry() {
        if(jQuery('.mansory-gallery').length > 0) {
            jQuery('.mansory-gallery').masonry({
                // options
                itemSelector: '.image-popup-vertical-fit',
            });
        }
    }

    function isMobileScreen() {
        return window.innerWidth <= 767; // Adjust the threshold as needed
    }
});
