if(typeof cgJsClass == 'undefined'){// !IMPORTANT otherwise might be broken if upload form after and gallery not visible
    cgJsClass = {};
}

cgJsClass = cgJsClass || {};
cgJsClass.gallery = cgJsClass.gallery ||  {};
cgJsClass.gallery.vars = cgJsClass.gallery.vars ||  {};
cgJsClass.gallery.language = cgJsClass.gallery.language ||  {};
cgJsClass.backend = true;
cgJsClass.gallery.dynamicOptions = cgJsClass.gallery.dynamicOptions ||  {};
cgJsClass.gallery.heightLogic = cgJsClass.gallery.heightLogic ||  {};
cgJsClass.gallery.thumbLogic = cgJsClass.gallery.thumbLogic ||  {};
cgJsClass.gallery.rowLogic = cgJsClass.gallery.rowLogic ||  {};
cgJsClass.gallery.documentclick = cgJsClass.gallery.documentclick ||  {};
cgJsClass.gallery.comment = cgJsClass.gallery.comment ||  {};
cgJsClass.gallery.views = cgJsClass.gallery.views ||  {};
cgJsClass.gallery.info = cgJsClass.gallery.info ||  {};
cgJsClass.gallery.sorting = cgJsClass.gallery.sorting ||  {};
cgJsClass.gallery.fbLike = cgJsClass.gallery.fbLike ||  {};
cgJsClass.gallery.getJson = cgJsClass.gallery.getJson ||  {};
cgJsClass.gallery.resize = cgJsClass.gallery.resize ||  {};
cgJsClass.gallery.hover = cgJsClass.gallery.hover ||  {};
cgJsClass.gallery.touch = cgJsClass.gallery.touch ||  {};
cgJsClass.gallery.categories = cgJsClass.gallery.categories ||  {};
cgJsClass.gallery.hashchange = cgJsClass.gallery.hashchange ||  {};
cgJsClass.gallery.user = cgJsClass.gallery.user ||  {};
cgJsClass.gallery.function = cgJsClass.gallery.function ||  {};
cgJsClass.gallery.function.search = cgJsClass.gallery.function.search ||  {};
cgJsClass.gallery.function.general = cgJsClass.gallery.function.general ||  {};
cgJsClass.gallery.function.general.ajax = cgJsClass.gallery.function.general.ajax ||  {};
cgJsClass.gallery.function.message = cgJsClass.gallery.function.message ||  {};
cgJsClass.gallery.upload = cgJsClass.gallery.upload ||  {};
cgJsClass.gallery.upload.events = cgJsClass.gallery.upload.events ||  {};
cgJsClass.gallery.upload.validation = cgJsClass.gallery.upload.validation ||  {};
cgJsClass.gallery.upload.functions = cgJsClass.gallery.upload.functions ||  {};
cgJsClass.gallery.upload.functions.events = cgJsClass.gallery.upload.functions.events ||  {};
cgJsClass.gallery.views = cgJsClass.gallery.views ||  {};
cgJsClass.gallery.views.fullwindow = cgJsClass.gallery.views.fullwindow ||  {};
cgJsClass.gallery.views.singleViewFunctions = cgJsClass.gallery.views.singleViewFunctions ||  {};
/*var recursive = function(){
    jQuery(window).trigger('resize');
    console.log('resized');
    setTimeout(function () {
        recursive();
    },5000);
};
recursive();*/
//debugger
jQuery(document).ready(function($){ //   return false;
//debugger

    var $cgRealIds = $('.cg-real-gids');

    if(!$cgRealIds.length){// so only load in real frontend guaranteed!!!!
        return;
    }

    cgJsClass.gallery.vars.jQuery = $;
    cgJsClass.gallery.vars.$cgRealIds = $cgRealIds;

    $.fn.cgGoTo = function(){
        $('html, body').animate({
            scrollTop: $(this).offset().top - 100+'px'
        }, 'fast');
        return this; // for chaining...
    };

    cgJsClass.gallery.function.general.tools.checkIfIsChrome();
    cgJsClass.gallery.function.general.tools.checkIfIsSafari();
    cgJsClass.gallery.function.general.tools.checkIfIsFF();
    cgJsClass.gallery.function.general.tools.checkIfIsEdge();
    cgJsClass.gallery.function.general.tools.checkIfInternetExplorer();

    cgJsClass.gallery.function.general.mobile.check();

    if(cgJsClass.gallery.vars.isMobile){
        cgJsClass.gallery.vars.windowWidthLastResize=screen.width;
    }else{
        cgJsClass.gallery.vars.windowWidthLastResize=$(window).width();
    }

    cgJsClass.gallery.comment.init();
    cgJsClass.gallery.rating.init();
    cgJsClass.gallery.sorting.init();
    cgJsClass.gallery.fbLike.clickFbLikeDiv();
    cgJsClass.gallery.touch.init($);
   // cgJsClass.gallery.documentclick.init(); nicht notwendig aktuell!!!!
    cgJsClass.gallery.views.switchView.init();
    cgJsClass.gallery.function.message.init();
    cgJsClass.gallery.views.clickFurtherImagesStep.init();
    cgJsClass.gallery.function.search.init();
    cgJsClass.gallery.views.keypress.init();
    cgJsClass.gallery.views.fullscreen.init();
    cgJsClass.gallery.views.fullwindow.init();
    cgJsClass.gallery.hashchange.initCheckHashChangeEvent();
    cgJsClass.gallery.categories.initClick();

    var $mainCGallery = $('.mainCGallery');
    var length = $mainCGallery.length;

    // check if image was opened
    //cgJsClass.gallery.hashchange.checkHash(jQuery,null,null,true);

    cgJsClass.gallery.function.general.tools.testTopControlsStyle($);

    cgJsClass.gallery.vars.dom = {};
    cgJsClass.gallery.vars.dom.body = $('body');
    cgJsClass.gallery.vars.dom.html = $('html');

    // do it here because body dom element is already cached then
    cgJsClass.gallery.function.general.tools.initTooltip($);

    contGallRemoveNotRequiredCgMessagesContainerAppendUniqueOne($);
    contGallRemoveNotRequiredCgMessagesContainerAppendUniqueOnePro($);

    var cgPageUrl = $('#cgPageUrl').val();

    var realGidsString = '';

    $cgRealIds.each(function (){
        if(!realGidsString){
            realGidsString += $(this).val();
        }else{
            realGidsString += ','+$(this).val();
        }
    });

/*// since 19.1.4 will be set via PHP if not exists
    var $cgCookiesToSet = $('.cg-cookies-to-set');
    $cgCookiesToSet.each(function (){
        var gid = $(this).attr('data-cg-gid');
        var cookieName = 'contest-gal1ery-'+gid+'-voting';
        cgJsClass.gallery.dynamicOptions.setCookie(gid,cookieName,$(this).attr('data-cg-cookie-voting-id'));
    });
*/


    jQuery.ajax({
        url : post_cg_load_v10_wordpress_ajax_script_function_name.cg_load_v10_ajax_url,
        method : 'POST',
        type : 'POST',
        data : {
            action : 'post_cg_load_v10',
            realGidsString : realGidsString,
            cgPageUrl : cgPageUrl
        },
    }).done(function(response) {

        // console.log('done');
        // console.log(response);

        var parser = new DOMParser();
        var parsedHtml = parser.parseFromString(response, 'text/html');
        parsedHtml = jQuery(parsedHtml);

        $scriptDataCgProcessing = parsedHtml.find('script[data-cg-processing="true"]');

        if($scriptDataCgProcessing.length){

            $scriptDataCgProcessing.each(function () {

                var script = jQuery(this).html();
                eval(script);

            });

        cgJsClass.gallery.getJson.init($,$mainCGallery,0,length);

            cgJsClass.gallery.views.initSingleViewScroll();

            cgJsClass.gallery.views.singleViewClickEvents.init($);

            cgJsClass.gallery.resize.init(jQuery);
            cgJsClass.gallery.upload.functions.init(jQuery);
            cgJsClass.gallery.upload.events.init(jQuery);
            cgJsClass.gallery.upload.events.initFileUpload(jQuery);
            cgJsClass.gallery.upload.events.initFileUploadBulk(jQuery);
            cgJsClass.gallery.user.events(jQuery);

        }else{
            cgJsClass.gallery.function.message.showPro('<p style="text-align:center;"><br>Something went wrong when loading gallery.<br>Ajax content could not be laoded code 1.<br><br></p>');
        }

    }).fail(function(xhr, status, error) {
        console.log(xhr);
        console.log(status);
        console.log(error);
        // then must be internal server error, must generally something go wrong
        cgJsClass.gallery.function.message.showPro('<p style="text-align:center;"><br>Something went wrong when loading gallery.<br>Ajax content could not be laoded code 2.<br><br></p>');
    }).always(function() {
    });


    });
