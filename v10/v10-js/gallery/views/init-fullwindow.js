cgJsClass.gallery.views.fullwindow = {
    init:function () {

        this.openEvent();
        this.closeEvent();

    },
    openEvent:function(){

        jQuery(document).on('click', '.cg-center-image-fullwindow', function () {


            var gid = jQuery(this).attr('data-cg-gid');
            var $mainCGdivContainer = jQuery('#mainCGdivContainer'+gid);

            // !Important, otherwise buggy behaviour appearing centerDiv not in right place
            cgJsData[gid].vars.cgCenterDiv.hide();

            $mainCGdivContainer.css('height','1200px');
            location.href = '#mainCGdivContainer'+gid;
            cgJsClass.gallery.views.fullwindow.openFunction(gid,true);
            $mainCGdivContainer.css('height','unset');

            /*            if(cgJsData[gid].vars.openedRealId>=1 && jQuery(this).hasClass('cg-inside-center-image-div')){
                            //  setTimeout(function () {
                            jQuery('#cg_show'+cgJsData[gid].vars.openedRealId+' .cg_gallery_info').click();
                            //  },100);
                        }*/

        });

    },
    openFunction: function (gid,openImage) {

        cgJsClass.gallery.vars.fullwindow = gid;

        // jQuery('#mainCGdivHelperParent'+gid).appendTo('body').addClass('cg_blink_image_appear_gallery_load');
        // jQuery('#mainCGdivHelperParent'+gid).hide().appendTo('body').fadeIn();
        var $mainCGdivHelperParent = jQuery('#mainCGdivHelperParent'+gid);
        // $mainCGdivHelperParent.find('#mainCGdiv'+gid).addClass('cg_hide_override').removeClass('cg_fade_in');
        $mainCGdivHelperParent.find('#mainCGslider'+gid).addClass('cg_hide_override');
        $mainCGdivHelperParent.appendTo('body');

        var sliderView = false;
        cgJsData[gid].vars.previousLookSlider = false;

        if((cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1)){
            cgJsData[gid].vars.previousLookSlider = true;
        }


        if((cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1) || (cgJsData[gid].options.pro.SliderFullWindow==1)){
            sliderView = true;
        }

        if(cgJsData[gid].options.pro.SliderFullWindow==1){
            cgJsData[gid].vars.previousLook = cgJsData[gid].vars.currentLook;
        }

        if(sliderView){

            if(cgJsData[gid].options.pro.SliderFullWindow==1){
                $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').addClass('cg_hide');
            }

            cgJsClass.gallery.views.switchView.sortViewSlider(gid);
            $mainCGdivHelperParent.find('.cg_further_images_container').addClass('cg_hide');
        }

        // jQuery('#mainCGdivHelperParent'+gid).addClass('cg_hide').appendTo('body').removeClass('cg_hide').addClass('cg_blink_image_appear_gallery_load');
        jQuery('#cgCenterImageClose'+gid).removeClass('cg_hide');
        jQuery('#cgCenterImageFullwindowHeader'+gid).addClass('cg_hide');
        jQuery('#cgCenterImageFullwindow'+gid).addClass('cg-center-image-close-fullwindow').removeClass('cg-center-image-fullwindow');
        jQuery('body').addClass('cg_body_overflow_hidden');
        //cgJsData[gid].vars.cgCenterDivAppearenceHelper.removeClass('cg_hide');

        cgJsClass.gallery.views.initOrderGallery(gid,false,null,openImage,false,false,false,sliderView);

        $mainCGdivHelperParent.find('#mainCGdiv'+gid).removeClass('cg_hide_override');
        $mainCGdivHelperParent.find('#mainCGslider'+gid).removeClass('cg_hide_override');



    },
    closeEvent: function () {

        jQuery(document).on('click', '.cg-center-image-close-fullwindow', function () {

            jQuery('html').removeClass('cg_no_scroll');

            var gid = jQuery(this).attr('data-cg-gid');

            var sliderView = false;

            if((cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1) || (cgJsData[gid].options.pro.SliderFullWindow==1)){
                sliderView = true;
            }

            /*
                        if(cgJsData[gid].vars.openedRealId>=1 && jQuery(this).hasClass('cg-inside-center-image-div') && sliderView==false){

                            cgJsClass.gallery.views.close(gid,false,cgJsData[gid].vars.openedRealId);
                            return;
                        }
            */


            cgJsClass.gallery.views.fullwindow.closeFunction(gid,true);

            // open Image if image was openend
            /*            if(cgJsData[gid].vars.openedRealId>=1 && jQuery(this).hasClass('cg-inside-center-image-div')){

                            if(cgJsData[gid].options.general.FullSizeSlideOutStart==1){
                                location.href = '#cgViewHelper'+gid;
                                return;
                            }

                            jQuery('#mainCGdiv'+gid).find('.cg-lds-dual-ring-div').removeClass('cg_hide').addClass('cg_fade_in_loader');

                            setTimeout(function () {

                                jQuery('#cg_show'+cgJsData[gid].vars.openedRealId+' .cg_gallery_info').click();

                                jQuery('#mainCGdiv'+gid).find('.cg-lds-dual-ring-div').removeClass('cg_fade_in_loader').addClass('cg_hide');

                            },700);
                        }else{
                            location.href = '#cgViewHelper'+gid;
                            //location.hash = ''; <<< nicht machen sonst springt ganz nach oben
                        }*/

        });

    },
    closeFunction: function (gid,openImage) {

        cgJsClass.gallery.vars.fullwindow = null;

        cgJsData[gid].vars.mainCGallery.addClass('cg_invisible').css('height','1000px');
        jQuery('#mainCGdivContainer'+gid).css('height','1200px');

        //cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');

        jQuery('#cgCenterDiv'+gid).hide();
        var $mainCGdivHelperParent = jQuery('#mainCGdivHelperParent'+gid);
        location.href = '#mainCGdivHelperParent'+gid;
        $mainCGdivHelperParent.prependTo('#mainCGdivContainer'+gid).slideDown();
        $mainCGdivHelperParent.find('.cg_gallery_thumbs_control').removeClass('cg_hide');
        var $mainCGslider = $mainCGdivHelperParent.find('.mainCGslider');
        $mainCGslider.addClass('cg_hide');
        jQuery('#cgCenterImageFullwindowHeader'+gid).removeClass('cg_hide');
        jQuery('#cgCenterImageFullwindow'+gid).addClass('cg-center-image-fullwindow').removeClass('cg-center-image-close-fullwindow');
        jQuery('#cgCenterImageClose'+gid).addClass('cg_hide');
        jQuery('body').removeClass('cg_body_overflow_hidden');

        var sliderView = false;

        if((cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1) || (cgJsData[gid].options.pro.SliderFullWindow==1)){
            sliderView = true;
        }

        if(cgJsData[gid].options.pro.SliderFullWindow==1){
            cgJsData[gid].vars.currentLook = cgJsData[gid].vars.previousLook;
            if(!(cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1)){
                var step = cgJsClass.gallery.dynamicOptions.getCurrentStep(gid,cgJsData[gid].vars.openedRealId); // Weil fängt mit erstem Schritt an
                cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,step,false,true,gid);// <<< no append here and no cg show remove with this parameters
                $mainCGslider.find('.cg_show').remove();
                cgJsClass.gallery.vars.hasToAppend=true;
            }
        }

        /*        var sliderView = false;

                if((cgJsData[gid].vars.currentLook=='thumb' && cgJsData[gid].options.general.SliderLook==1) || (cgJsData[gid].options.pro.SliderFullWindow==1 && cgJsData[gid].vars.currentLook=='thumb')){
                    sliderView = true;
                }*/

        if(cgJsData[gid].vars.previousLookSlider==false){
            cgJsData[gid].vars.openedRealId = 0;
        }

        cgJsClass.gallery.views.initOrderGallery(gid,true,null,openImage,false,false,false,sliderView);

        setTimeout(function () {
            jQuery('#mainCGdivContainer'+gid).css('height','unset');
            cgJsData[gid].vars.mainCGallery.removeClass('cg_invisible').css('height','unset').addClass('cg_fade_in');
            jQuery('#cgViewHelper'+gid).cgGoTo();
        },400);


        /*
                    var order = cgJsData[gid].vars.openedGalleryImageOrder;

                    cgJsClass.gallery.views.close(gid);
                    cgJsClass.gallery.views.singleView.openAgain(gid, order);*/

    },
    checkIfGalleryAlreadyFullWindow: function (gid) {

        if(cgJsClass.gallery.vars.isMobile){
            var windowWidth = screen.width;
        }else{
            var windowWidth = jQuery(window).width();
        }

        var widthMainCGallery = parseInt(jQuery('#mainCGdivContainer'+gid).parent().width());

        var widthDifferenceCheck = windowWidth-widthMainCGallery;

        if(widthDifferenceCheck<100){
            cgJsData[gid].vars.galleryAlreadyFullWindow = true;
            jQuery('#cgCenterImageFullwindowHeader'+gid).hide();
            jQuery('#cgCenterImageFullwindow'+gid).hide();
        }else{
            cgJsData[gid].vars.galleryAlreadyFullWindow = false;
            jQuery('#cgCenterImageFullwindowHeader'+gid).show();
            jQuery('#cgCenterImageFullwindow'+gid).show();
        }

    }
};