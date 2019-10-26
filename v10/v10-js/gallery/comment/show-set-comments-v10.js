cgJsClass.gallery.comment.showSetComments = function (realId,gid) {

            var name = jQuery('#cgCenterImageCommentsDivEnterTitle'+gid).val();
            var comment = jQuery('#cgCenterImageCommentsDivEnterTextarea'+gid).val();

            if(name.length<2){
                var errorMessage = cgJsClass.gallery.language.TheNameFieldMustContainTwoCharactersOrMore;
                jQuery('#cgCenterImageCommentsDivEnterTitleError'+gid).text(errorMessage).removeClass('cg_hide');
            }

            if(comment.length<3){
                var errorMessage = cgJsClass.gallery.language.TheCommentFieldMustContainThreeCharactersOrMore;
                jQuery('#cgCenterImageCommentsDivEnterTextareaError'+gid).text(errorMessage).removeClass('cg_hide');
            }

            if(name.length<2 || comment.length<3){ return; }

            jQuery('#cgCenterImageCommentsDivEnterTitle'+gid).val('');
            jQuery('#cgCenterImageCommentsDivEnterTextarea'+gid).val('');

            jQuery('#cgCenterImageCommentsDiv'+gid).removeClass('cg_hide');
            jQuery('#cgCenterImageCommentsDivTitle'+gid).removeClass('cg_hide');
            jQuery('#cgCenterInfoDiv'+gid).find('.cg-center-image-comments-div-parent-parent').removeClass('cg_hide');

            jQuery('#cgCenterImageCommentsDivEnterTitleError'+gid).addClass('cg_hide');
            jQuery('#cgCenterImageCommentsDivEnterTextareaError'+gid).addClass('cg_hide');

            // in der function später kommt *1000 vor weil auf php unix time eingestellt ist welches mit 1000 weniger zurückgibt
            var timestamp = parseInt(new Date().getTime())/1000;

            var date = cgJsClass.gallery.comment.getDateDependsOnLocaleLang(timestamp);

            var commentDiv = jQuery('<div class="cg-center-image-comments-div"></div>');
            commentDiv.append('<p>'+comment+'</p>');
            commentDiv.prepend('<p>'+name+'</p>');
            commentDiv.prepend('<p>'+date+'</p>');
            jQuery("#cgCenterImageCommentsDiv"+gid).prepend(commentDiv);
            jQuery("#cgCenterImageCommentsDiv"+gid).find('.cg-center-for-your-comment-message').remove();

            var thankYouDiv = jQuery('<div class="cg-center-image-comments-div"></div>');
            thankYouDiv.prepend('<p class="cg-center-for-your-comment-message">'+cgJsClass.gallery.language.ThankYouForYourComment+'</p>');
            jQuery("#cgCenterImageCommentsDiv"+gid).prepend(thankYouDiv);

            // Anders funktioniert es ansonsten im FullWindow nicht
            if(cgJsClass.gallery.vars.fullwindow>0){

                location.href = '#cgCenterImageCommentsDiv'+gid;
                cgJsClass.gallery.views.singleView.createImageUrl(gid,realId);

            }else{
                jQuery('html, body').animate({
                    scrollTop: jQuery('#cgCenterImageCommentsDiv'+gid).offset().top - 110+'px'
                }, 'fast');
            }


            // commentar count aktualisieren!
            cgJsClass.gallery.comment.setComment(realId,1,gid);


    var widthButton = jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).width();
            jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).width(widthButton);
            jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).css({
                'pointer-events': 'none',
                'cursor': 'none'
            });


            // timer disabled submit button
            var checkRecursive = function checkRecursive(i){

                setTimeout(function () {

                        i--;

                        if(i==0){
                            jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).prop('disabled',false);
                            jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).text(cgJsClass.gallery.language.Send);
                            jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).removeAttr('style');
                            return;
                        }

                        jQuery('#cgCenterImageCommentsDivEnterSubmit'+gid).text(i);
                        checkRecursive(i,false);

                },1000);

            }

            checkRecursive(11);

                cgJsClass.gallery.comment.checkIfTopBottomArrowsRequired(gid);


            jQuery.ajax({
                url : cg_show_set_comments_v10_wordpress_ajax_script_function_name.cg_show_set_comments_v10_ajax_url,
                type : 'post',
                data : {
                    action : 'cg_show_set_comments_v10',
                    pid : realId,
                    gid : gid,
                    name : name,
                    comment : comment
                },
                success : function( response ) {



                }
            });



}

