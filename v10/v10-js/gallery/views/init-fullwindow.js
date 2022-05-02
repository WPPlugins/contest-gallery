cgJsClass.gallery.views.fullwindow.init = function () {

    cgJsClass.gallery.views.fullwindow.openEvent();
    cgJsClass.gallery.views.fullwindow.closeEvent();

};
cgJsClass.gallery.views.fullwindow.openEvent = function(){

        jQuery(document).on('click', '.cg-center-image-fullwindow', function () {

            var gid = jQuery(this).attr('data-cg-gid');
            var $mainCGdivContainer = jQuery('#mainCGdivContainer'+gid);

            // !Important, otherwise buggy behaviour appearing centerDiv not in right place
            cgJsData[gid].vars.cgCenterDiv.hide();

            $mainCGdivContainer.css('height','1200px');

            cgJsData[gid].vars.mainCGdivHelperParent.animate({
                scrollTop: $mainCGdivContainer.offset().top - 70+'px'
            }, 0, function () {
            });

            cgJsClass.gallery.views.fullwindow.openFunction(gid,jQuery(this));

        });

        jQuery(document).on('click', '.cg-fullwindow-configuration-button', function () {

            var $element = jQuery(this);

            var gid = $element.attr('data-cg-gid');

            cgJsClass.gallery.upload.functions.close(gid,true);

            var $mainCGdivHelperParent = $element.closest('.mainCGdivHelperParent');

            if(cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened){
                $mainCGdivHelperParent.find('.mainCGdivFullWindowConfigurationArea').removeClass('cg_opened');
                cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened = false;
            }else{
                $mainCGdivHelperParent.find('.mainCGdivFullWindowConfigurationArea').addClass('cg_opened');
                setTimeout(function () {
                    cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened = true;
                },10);
            }

        });

        jQuery(document).on('click', '.mainCGdivFullWindowConfigurationAreaCloseButtonContainer', function () {

            var $element = jQuery(this);

            var gid = $element.attr('data-cg-gid');

            cgJsClass.gallery.upload.functions.close(gid);

            var $mainCGdivHelperParent = $element.closest('.mainCGdivHelperParent');

            $mainCGdivHelperParent.find('.mainCGdivFullWindowConfigurationArea').removeClass('cg_opened');
            cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened = false;
            cgJsClass.gallery.function.general.tools.checkIfCloseFullWindowButtonIsRequiredBecauseOfNoContent(gid);

        });

        jQuery(document).on("click", "body > .mainCGdivHelperParent .mainCGdivFullWindowConfigurationArea .cg_select_order", function(){
            var $mainCGdivFullWindowConfigurationArea = jQuery(this).closest('.mainCGdivFullWindowConfigurationArea');
            $mainCGdivFullWindowConfigurationArea.addClass('cg_cant_be_closed');// otherwise will close settings
            if(jQuery(this).is(':focus')){
                $mainCGdivFullWindowConfigurationArea.find('.cg_search_input').addClass('cg_opacity_0_3');
                $mainCGdivFullWindowConfigurationArea.find('.cg-cat-select-area').addClass('cg_opacity_0_3');
            }
            setTimeout(function () {
                $mainCGdivFullWindowConfigurationArea.removeClass('cg_cant_be_closed');
            },10);
        });

        jQuery(document).on("change", "body > .mainCGdivHelperParent .mainCGdivFullWindowConfigurationArea .cg_select_order", function(){
            var $mainCGdivFullWindowConfigurationArea = jQuery(this).closest('.mainCGdivFullWindowConfigurationArea');
            setTimeout(function () {
                $mainCGdivFullWindowConfigurationArea.find('.cg_search_input').removeClass('cg_opacity_0_3');
                $mainCGdivFullWindowConfigurationArea.find('.cg-cat-select-area').removeClass('cg_opacity_0_3');
                $mainCGdivFullWindowConfigurationArea.removeClass('cg_cant_be_closed');
            },10);
        });

        jQuery(document).on("change", "body > .mainCGdivHelperParent .mainCGdivFullWindowConfigurationArea .cg_select_cat_label ", function(){
            var $mainCGdivFullWindowConfigurationArea = jQuery(this).closest('.mainCGdivFullWindowConfigurationArea');
            $mainCGdivFullWindowConfigurationArea.addClass('cg_cant_be_closed');// otherwise will close settings
            setTimeout(function () {
                $mainCGdivFullWindowConfigurationArea.find('.cg_search_input').removeClass('cg_opacity_0_3');
                $mainCGdivFullWindowConfigurationArea.find('.cg-cat-select-area').removeClass('cg_opacity_0_3');
                $mainCGdivFullWindowConfigurationArea.removeClass('cg_cant_be_closed');
            },10);
        });

        jQuery(document).on("focusout", "body > .mainCGdivHelperParent .mainCGdivFullWindowConfigurationArea .cg_select_order", function(){
            var $mainCGdivFullWindowConfigurationArea = jQuery(this).closest('.mainCGdivFullWindowConfigurationArea');
            $mainCGdivFullWindowConfigurationArea.find('.cg_search_input').removeClass('cg_opacity_0_3');
            $mainCGdivFullWindowConfigurationArea.find('.cg-cat-select-area').removeClass('cg_opacity_0_3');
        });


        // consider order! Has to be before configuration button!
        jQuery(document).on("click", "body > .mainCGdivHelperParent", function(e){

            if(cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened){

                var $eTarget = jQuery(e.target);

                var gid = jQuery(this).attr('data-cg-gid');

                var sliderView = false;

                if(cgJsData[gid].vars.currentLook=='slider'){
                    sliderView = true;
                }

                // check !($eTarget.hasClass('cg_append') && sliderView==true) important! Otherwise settings will always disappear when something changed slider is visible
                // for !$eTarget.hasClass('cg_further_images') is same!!!
                if(!$eTarget.is('.mainCGdivFullWindowConfigurationArea') && $eTarget.closest('.mainCGdivFullWindowConfigurationArea').length==0 &&
                    !$eTarget.hasClass('cg_further_images') && !$eTarget.hasClass('cg_fe_controls_style_white') && !($eTarget.hasClass('cg_append') && sliderView==true)
                    && !$eTarget.hasClass('cgChangeTopControlsStyleOptionTest')){
                    var $element = jQuery(this);
                    var gid = $element.attr('data-cg-gid');
                    if(!$element.find('#mainCGdivFullWindowConfigurationArea'+gid).hasClass('cg_cant_be_closed')){
                        $element.find('#mainCGdivFullWindowConfigurationArea'+gid).removeClass('cg_opened');
                    }

                    cgJsClass.gallery.function.general.tools.checkIfCloseFullWindowButtonIsRequiredBecauseOfNoContent(gid);

                    cgJsClass.gallery.vars. fullWindowConfigurationAreaIsOpened = false;
                }

            }

        });


};
cgJsClass.gallery.views.fullwindow.closeEvent = function (gid) {

    jQuery(document).on('click', '.cg-center-image-close-fullwindow', function () {

        cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll');

        var gid = jQuery(this).attr('data-cg-gid');

        if(cgJsClass.gallery.vars.fullscreen){
            cgJsClass.gallery.views.fullscreen.close(gid);
            cgJsData[gid].vars.cgCenterDivLastHeight = null;
            cgJsClass.gallery.vars.fullscreen = false;// might be not done on close if close button is clicked, so do this here

        }else{
            var $element = jQuery(this);
            cgJsClass.gallery.views.fullwindow.closeFunction(gid,true,$element);
            cgJsClass.gallery.vars.fullscreen = false;// might be not done on close if close button is clicked, so do this here
        }

    });

};
cgJsClass.gallery.views.fullwindow.checkAndHideFullWindowConfigurationButton = function (gid,$cgCenterDiv) {

    var categoriesCheck = false;

    if(cgJsData[gid].vars.showCategories){
        if(Object.keys(cgJsData[gid].vars.categories).length>=2){
            categoriesCheck = true;// then at least 2 categories will be displayed in header controls
        }
    }

    if(!categoriesCheck && cgJsData[gid].options.general.AllowSort!=1 && cgJsData[gid].options.pro.Search!=1 && cgJsData[gid].options.general.RandomSortButton!=1){
        if($cgCenterDiv){
            $cgCenterDiv.find('.cg-fullwindow-configuration-button').addClass('cg_hide');
        }else{
            cgJsData[gid].vars.mainCGdivHelperParent.find('.cg-fullwindow-configuration-button').addClass('cg_hide');
        }
    }else{
        if($cgCenterDiv){
            $cgCenterDiv.find('.cg-fullwindow-configuration-button').removeClass('cg_hide');
        }
    }

};
cgJsClass.gallery.views.fullwindow.checkIfGalleryAlreadyFullWindow = function (gid) {

        if(cgJsClass.gallery.vars.isMobile){
            var windowWidth = screen.width;
        }else{
            var windowWidth = jQuery(window).width();
        }

        // var widthMainCGallery = parseInt(jQuery('#mainCGdivContainer'+gid).parent().width());
        //   var cssWidth = jQuery('#mainCGdivContainer'+gid).parent().css('width');
        var mainCGdivContainerWidth = jQuery('#mainCGdivContainer'+gid).width();
        //   debugger
        var widthDifferenceCheck = windowWidth-mainCGdivContainerWidth;

        if(widthDifferenceCheck<100){
            cgJsData[gid].vars.galleryAlreadyFullWindow = true;
            jQuery('#cgCenterImageFullwindowHeader'+gid).hide();
            jQuery('#cgCenterImageFullwindow'+gid).hide();
        }else{
            cgJsData[gid].vars.galleryAlreadyFullWindow = false;
            if(!cgJsClass.gallery.vars.fullwindow){
                jQuery('#cgCenterImageFullwindowHeader'+gid).show();
            }
            jQuery('#cgCenterImageFullwindow'+gid).show();
        }

};