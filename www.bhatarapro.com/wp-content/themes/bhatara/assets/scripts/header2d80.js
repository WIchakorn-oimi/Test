/**
 * Attach an event listener to elements matching the specified selector to handle click events.
 * If the current URL does not contain the URL of the business application,
 * the script redirects to the business application URL appended with the current event URL.
 *
 * @param {object} $ - Reference to the jQuery object.
 */
jQuery(document).ready(function($) {
    $('body').on('click', '.header-left .biz-sub.sub-final h2', function (event){
        // Get the current URL of the page
        let currentUrl = window.location.href;
        // Get the URL of the current event
        let currentEvent = $(this).find('a').attr('href');
        // Get the URL of the business application
        let bizAppUrl = $(this).parents('.biz-sub.sub-final').find('h1 a').attr('href');

        // Check if the current URL does not contain the URL of the business application
        if (!currentUrl.includes(bizAppUrl)) {
            // Remove trailing slash if present in the business application URL
            bizAppUrl = bizAppUrl.endsWith('/') ? bizAppUrl.slice(0, -1) : bizAppUrl;
            // Construct the new URL by appending the current event URL to the business application URL
            const newUrl = bizAppUrl + currentEvent;
            // Redirect to the new URL
            window.location.href = newUrl;
        }
    });

    jQuery('.to-top').click(function() { 
        jQuery("html, body").animate({ 
            scrollTop: 0 
        }, 600); 
        return false; 
    }); 
});
