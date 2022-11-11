cgJsClass.gallery.views.clickFurtherImagesStep = {
    waitingInterval: null,
    init: function () {

        jQuery(document).on('change','.cg_further_images_select',function () {

            //cgJsData[jQuery(this).attr('data-cg-gid')].vars.stepsNavigationTop.find('.cg_further_images[data-cg-step="'+jQuery(this).val()+'"]').click();
            // work with this instead of stepsNavigationTop because then scrolls to top if required
            jQuery(this).closest('.cg_further_images_container').find('.cg_further_images[data-cg-step="'+jQuery(this).val()+'"]').click();

        });

        jQuery(document).on('click','.cg_further_images_select_nav_prev',function () {

            var gid =  jQuery(this).attr('data-cg-gid');

            if(cgJsClass.gallery.vars.fullwindow && cgJsData[gid].vars.currentLook=='blog'){
                var $step = cgJsData[gid].vars.mainCGdiv.find('> .cg_further_images_and_top_controls_container .cg_further_images_container').find('.cg_further_images_hidden_nav .cg_further_images.cg_further_images_selected');
            }else{
                var $step = jQuery(this).closest('.cg_further_images_container').find('.cg_further_images_hidden_nav .cg_further_images.cg_further_images_selected');
            }

            $step.prev().click();

        });

        jQuery(document).on('click','.cg_further_images_select_nav_next',function () {

            var gid =  jQuery(this).attr('data-cg-gid');

            if(cgJsClass.gallery.vars.fullwindow && cgJsData[gid].vars.currentLook=='blog'){
                var $step = cgJsData[gid].vars.mainCGdiv.find('> .cg_further_images_and_top_controls_container .cg_further_images_container').find('.cg_further_images_hidden_nav .cg_further_images.cg_further_images_selected');
            }else{
                var $step = jQuery(this).closest('.cg_further_images_container').find('.cg_further_images_hidden_nav .cg_further_images.cg_further_images_selected');
            }

            $step.next().click();

        });

        jQuery(document).on('click','.cg_further_images',function () {

            if(cgJsClass.gallery.vars.cgFurtherImagesStepClicked){// to avoid fast clicking
                return;
            }else{
                cgJsClass.gallery.vars.cgFurtherImagesStepClicked = true;
                setTimeout(function (){
                    cgJsClass.gallery.vars.cgFurtherImagesStepClicked = false;
                },500);
            }

            cgJsClass.gallery.vars.cgFurtherImagesClickedInfoForCloneStep = true;

            if(jQuery(this).hasClass('cg_further_images_selected') && !jQuery(this).hasClass('cg_view_change')){// then already active and can be returned
                return;
            }

            var $element = jQuery(this);

            var gid = $element.attr('data-cg-gid');

            if(cgJsClass.gallery.function.general.tools.setWaitingForValues(gid,$element,'click')){
                return;
            }

            if(cgJsData[gid].vars.currentLook=='blog'){
                cgJsClass.gallery.blogLogic.reset(gid);
            }
            cgJsData[gid].vars.cgLdsDualRingCGcenterDivHide.addClass('cg_hide');
            cgJsClass.gallery.vars.dom.body.addClass('cg_body_overflow_hidden');
            cgJsClass.gallery.vars.dom.html.addClass('cg_no_scroll cg_body_overflow_hidden');

            var stepNumber = parseInt($element.attr('data-cg-step'));

            cgJsData[gid].vars.currentStep = stepNumber;

            var isViewChange = false;

            if($element.hasClass('cg_view_change')){
                $element.removeClass('cg_view_change');
                isViewChange = true;
            }

            var cg_sorting_changed = false;

            if($element.hasClass('cg_sorting_changed')){
                $element.removeClass('cg_sorting_changed');
                cg_sorting_changed = true;
            }
            var cg_random_button_clicked = false;

            if($element.hasClass('cg_random_button_clicked')){
                $element.removeClass('cg_random_button_clicked');
                cg_random_button_clicked = true;
            }

            var sliderView = false;

            if(cgJsData[gid].vars.currentLook=='slider' && cgJsData[gid].vars.currentLook != 'blog'){
                sliderView = true;
            }

            if(cgJsData[gid].vars.currentLook=='slider' && cgJsData[gid].vars.currentLook != 'blog'){

                var PicsPerSite = parseInt(cgJsData[gid].options.general.PicsPerSite);

                var order = stepNumber*PicsPerSite-PicsPerSite;

                //     var openedRealId = jQuery('#mainCGslider'+gid).find('.cg_show[data-cg-order='+order+']').attr('data-cg-id');
                var imageData = cgJsData[gid].image[order];
                var firstKey = Object.keys(imageData)[0];
                var realId = imageData[firstKey]['id'];

                if(!isViewChange && !cg_sorting_changed && !cg_random_button_clicked){
                    cgJsData[gid].vars.openedRealId = realId;
                }

                cgJsClass.gallery.views.singleViewFunctions.setFurtherSteps(gid,order);

                cgJsData[gid].vars.mainCGallery(' + .cg_further_images_container').remove();

                if(cg_random_button_clicked){
                    cgJsClass.gallery.views.initOrderGallery(gid,null,null,true,true,null,true);
                    //cgJsClass.gallery.views.initOrderGallery(gid,null,null,true,null,true);
                    //cgJsClass.gallery.thumbLogic.init(jQuery,gid,null,null,true,null,null,true);

                }else{

                    if(isViewChange){
                        cgJsClass.gallery.views.initOrderGallery(gid,null,null,true,null,true);
                    }else{
                        cgJsClass.gallery.views.initOrderGallery(gid,null,null,true,true,null);
                    }

                }


            }else{

                // Pauschal für Slider Look notwendig damit diese Funktion richtig funktioniert
                if($element.hasClass('cg_random_button_clicked')){
                    $element.removeClass('cg_random_button_clicked');
                }

                cgJsClass.gallery.vars.hasToAppend = true;

                // falls ein Bild geöffnet ist, muss alles zurückgesetzt werden!!!!
                if(cgJsData[gid].vars.openedRealId>0 && cgJsData[gid].vars.currentLook!='blog'){
                    cgJsClass.gallery.views.close(gid);
                }

                cgJsData[gid].vars.openedRealId = 0;

                // hier am Anfang machen sonst funktioniert es nicht!
                // spring zum oberen further images falls das untere geklickt wurde
                /*            if(jQuery(this).closest('.cg_further_images_container').prev().hasClass('mainCGallery')){ // geht ehe nicht!!!!
                                jQuery('#cgFurtherImagesContainerDiv'+gid).cgGoTo();
                            }*/

                // height setzten damit es nicht springt weil empty und append von bildern gemacht wird
                cgJsData[gid].vars.mainCGallery.height(cgJsData[gid].vars.mainCGallery.height());

                if($element.hasClass('cg-center-arrow-right-next-step')){
                    var nextRealId = $element.attr('data-cg-step-next-real-id');
                    cgJsData[gid].vars.openedRealId = nextRealId;
                }

                if($element.hasClass('cg-center-arrow-left-prev-step')){
                    var prevRealId = $element.attr('data-cg-step-prev-real-id');
                    cgJsData[gid].vars.openedRealId = prevRealId;
                }

                if($element.hasClass('cg-center-arrow-right-next-step') || $element.hasClass('cg-center-arrow-right-next-step') || $element.closest('.cg_further_images_container_bottom').length){
                    setTimeout(function () {
                        cgJsClass.gallery.vars.dom.html.addClass('cg_scroll_behaviour_initial');
                        cgJsClass.gallery.vars.dom.body.addClass('cg_scroll_behaviour_initial');
                        // cgJsData[gid].vars.cgCenterDivAppearenceHelper.removeClass('cg_hide');

                        // is done at the bottom also!!!
                        // cgJsData[gid].vars.mainCGdiv.get(0).scrollIntoView();
                        jQuery('html, body').animate({
                            scrollTop: cgJsData[gid].vars.mainCGdiv.offset().top - 10+'px'
                        }, 0, function () {
                        });

                        cgJsData[gid].vars.mainCGdiv.find('.cg_header').addClass('cg_pointer_events_none');
                        cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container').add('cg_pointer_events_none');
                        // to go sure that user does not click an image if fast clicking
                        cgJsData[gid].vars.mainCGallery.find('.cg_show').addClass('cg_pointer_events_none');

                        cgJsClass.gallery.vars.dom.html.removeClass('cg_scroll_behaviour_initial');
                        cgJsClass.gallery.vars.dom.body.removeClass('cg_scroll_behaviour_initial');
                        // to go sure remove it here also
                        setTimeout(function () {
                            cgJsData[gid].vars.mainCGdiv.find('.cg_header').removeClass('cg_pointer_events_none');
                            cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container').removeClass('cg_pointer_events_none');
                            // to go sure that user does not click an image if fast clicking
                            cgJsData[gid].vars.mainCGallery.find('.cg_show').removeClass('cg_pointer_events_none');
                            // cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');
                        },700);
                    },1);
                }

                cgJsClass.gallery.dynamicOptions.checkStepsCutImageData(jQuery,stepNumber,true,false,gid,null,null,isViewChange);

                // height wieder rausnehmen
                cgJsData[gid].vars.mainCGallery.height('auto');

                if(jQuery(this).hasClass('cg_cloned')){
                    location.href = '#cgFurtherImagesContainerDivPositionHelper'+gid;
                }

                // untere steps pauschal entfernen, aber erst hier
                cgJsData[gid].vars.mainCGallery.next('.cg_further_images_container').remove();

                
                if(!cgJsClass.gallery.vars.fullwindow){
                    cgJsClass.gallery.vars.dom.body.removeClass('cg_body_overflow_hidden');
                    cgJsClass.gallery.vars.dom.html.removeClass('cg_no_scroll cg_body_overflow_hidden');
                }

                cgJsData[gid].vars.mainCGallery.addClass('cg_fade_in');

                // do it again here otherwise might scroll completly to bottom if click was done during scrolling effect
                if($element.closest('.cg_further_images_container_bottom').length){
                    setTimeout(function () {
                        jQuery('html, body').animate({
                            scrollTop: cgJsData[gid].vars.mainCGdiv.offset().top - 10+'px'
                        }, 0, function () {
                            jQuery('html, body').animate({
                                scrollTop: cgJsData[gid].vars.mainCGdiv.offset().top - 10+'px'
                            }, 0, function () {
                                // cgJsData[gid].vars.cgCenterDivAppearenceHelper.addClass('cg_hide');
                            });
                        });
                    },100);
                }

            }
        });

    },
    cloneStep: function (gid,$cg_further_images_container,isFromBlogLogicNotFromScroll) {

        if($cg_further_images_container){

            if(cgJsData[gid].vars.$cg_further_images_container_bottom){
                cgJsData[gid].vars.$cg_further_images_container_bottom.remove();
                cgJsData[gid].vars.$cg_further_images_container_bottom = null;
            }

            setTimeout(function (){
                if(cgJsData[gid].vars.$cgVerticalSpaceCreatorThumbView){
                    cgJsData[gid].vars.$cg_further_images_container_top = $cg_further_images_container;
                    if(!cgJsClass.gallery.vars.fullwindow){
                        cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container_bottom').remove();// do it here again for sure
                        cgJsData[gid].vars.$cg_further_images_container_bottom = $cg_further_images_container.clone().removeAttr('id').addClass('cg_further_images_container_bottom').insertAfter(cgJsData[gid].vars.$cgVerticalSpaceCreatorThumbView);
                        cgJsData[gid].vars.$cg_further_images_container_bottom.attr('id','cgFurtherImagesContainerDivBottom'+gid);
                    }
                }else{
                    cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container_bottom').remove();// do it here again for sure
                    cgJsData[gid].vars.$cg_further_images_container_top = $cg_further_images_container;
                    cgJsData[gid].vars.$cg_further_images_container_bottom = $cg_further_images_container.clone().removeAttr('id').addClass('cg_further_images_container_bottom').insertAfter(cgJsData[gid].vars.mainCGallery);
                    cgJsData[gid].vars.$cg_further_images_container_bottom.attr('id','cgFurtherImagesContainerDivBottom'+gid);
                }
                if(cgJsData[gid].vars.currentLook=='blog' && !isFromBlogLogicNotFromScroll){
                    cgJsData[gid].vars.$cg_further_images_container_bottom.addClass('cg_hide');
                }else if(cgJsData[gid].vars.currentLook=='blog' && isFromBlogLogicNotFromScroll){
                    if(cgJsClass.gallery.vars.cgFurtherImagesClickedInfoForCloneStep){
                        cgJsClass.gallery.vars.cgFurtherImagesClickedInfoForCloneStep = false;
                        return;
                    }
                    cgJsData[gid].vars.$cg_further_images_container_bottom.removeClass('cg_hide');
                }

                if(cgJsClass.gallery.vars.fullwindow){
                    if(cgJsData[gid].vars.currentLook=='blog'){
                        cgJsData[gid].vars.mainCGdivHelperChild.find('.cg_further_images_container').replaceWith(cgJsData[gid].vars.mainCGdiv.find('> .cg_further_images_and_top_controls_container .cg_further_images_container').clone().removeClass('cg_hide'));

                        cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container_bottom_as_text').remove();

                            cgJsClass.gallery.views.clickFurtherImagesStep.setBottomContainerAsText(gid);

                    }
                }

            },80);



        }

    },
    setBottomContainerAsText: function (gid){

        if(Object.keys(cgJsData[gid].fullImageDataFiltered).length>cgJsData[gid].options.general.PicsPerSite){

            var $cg_further_images_container = cgJsData[gid].vars.cg_sort_div_blogLookFullWindow.find('.cg_further_images_container');

            // have to be corrected for blog view full window
            cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container_bottom').each(function (index){
                if(index==0){
                   jQuery('<div class="cg_further_images_container_bottom_as_text" style="width: '+cgJsData[gid].vars.widthmainForCalculation+'px;">' +
                   // jQuery('<div class="cg_further_images_container_bottom_as_text" >' +
                        '<div data-cg-gid="'+gid+'" class="cg_further_images_select_nav_prev '+
                        (($cg_further_images_container && $cg_further_images_container.find('.cg_further_images_select_nav_prev').hasClass('cg_further_images_select_nav_none')) ? 'cg_further_images_select_nav_none' : '')+'">'+cgJsClass.gallery.language[gid].PreviousPage+'</div>' +
                        '<div class="cg_further_images_select_nav_divider"></div>' +
                        '<div data-cg-gid="'+gid+'"  class="cg_further_images_select_nav_next '+
                        (($cg_further_images_container && $cg_further_images_container.find('.cg_further_images_select_nav_next').hasClass('cg_further_images_select_nav_none')) ? 'cg_further_images_select_nav_none' : '')+'">'+cgJsClass.gallery.language[gid].NextPage+'</div>' +
                        '</div>').insertAfter(jQuery(this));
                }
                if(index!=0){
                    jQuery(this).remove();
                }
            });

        }

    },
    setBottomContainerAsTextWidth: function (gid){
        cgJsData[gid].vars.mainCGdiv.find('.cg_further_images_container_bottom_as_text').width(cgJsData[gid].vars.widthmainForCalculation);
    }
};