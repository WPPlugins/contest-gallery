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

    jQuery(document).on('click', 'body > .mainCGdivHelperParent .mainCGdiv .cg-cat-select-area-show-less', function () {
            jQuery(this).closest('.mainCGdiv').find('.cg_sort_div_mobile_left .cg-fullwindow-configuration-button').click();
    });

    jQuery(document).on('click', '.cg-fullwindow-configuration-button', function () {

        var $element = jQuery(this);

        var gid = $element.attr('data-cg-gid');

        cgJsClass.gallery.upload.functions.close(gid,true);

        var $mainCGdivHelperParent = $element.closest('.mainCGdivHelperParent');
        var $mainCGdivFullWindowConfigurationArea = $mainCGdivHelperParent.find('.mainCGdivFullWindowConfigurationArea');

        if(cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened){
            $mainCGdivFullWindowConfigurationArea.removeClass('cg_opened');
            cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened = false;
        }else{
            $mainCGdivFullWindowConfigurationArea.addClass('cg_opened');
            cgJsData[gid].vars.mainCGdivFullWindowConfigurationArea = $mainCGdivFullWindowConfigurationArea;
            cgJsClass.gallery.blogLogic.setWidthMainCGdivFullWindowConfigurationArea(gid);
            cgJsClass.gallery.blogLogic.setTopMainCGdivFullWindowConfigurationArea(gid);

            setTimeout(function () {
                cgJsClass.gallery.vars.fullWindowConfigurationAreaIsOpened = true;
            },10);
        }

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
            if(
                !$eTarget.is('.mainCGdivFullWindowConfigurationArea') && $eTarget.closest('.mainCGdivFullWindowConfigurationArea').length==0 &&
                !$eTarget.hasClass('cg_further_images') && !$eTarget.hasClass('cg_fe_controls_style_white') && !($eTarget.hasClass('cg_append') && sliderView==true
            )
                && !$eTarget.hasClass('cgChangeTopControlsStyleOptionTest')){
                var $element = jQuery(this);
                var gid = $element.attr('data-cg-gid');
                if(!$element.find('#mainCGdivFullWindowConfigurationArea'+gid).hasClass('cg_cant_be_closed')){
                    $element.find('#mainCGdivFullWindowConfigurationArea'+gid).removeClass('cg_opened');
                }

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