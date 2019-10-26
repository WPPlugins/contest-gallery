cgJsClass.gallery.comment.setComment = function (realId,addCountC,gIndex) {

        if(cgJsData[gIndex].options.general.AllowComments>=1){

            var CountC = parseInt(cgJsData[gIndex].comment[realId]);
            if(CountC>=1 || addCountC>=1){
                var starLook = 'cg_gallery_comments_div_icon_on';
            }else{
                var starLook = 'cg_gallery_comments_div_icon_off';
            }

            if(addCountC == 0) {

                var imageObject = cgJsData[gIndex].imageObject[realId];

                var position = '';

                if(cgJsData[gIndex].options.visual['CommentPositionGallery']==2){
                    position = 'cg_center';
                }

                if(cgJsData[gIndex].options.visual['CommentPositionGallery']==3){
                    position = 'cg_right';
                }



                var commentDiv = '<div class="cg_gallery_comments_div"><div class="cg_gallery_comments_div_child '+position+'" ><div class="cg_gallery_comments_div_icon '+starLook+' cg_gallery_comments_div_icon'+realId+'"></div>' +
/*                    '<img class="cg_png_comments_icon" data-cg_id="'+realId+'" src="'+cgJsClass.gallery.vars.pluginsUrl+'/contest-gallery/v10/v10-css/comments_icon.png" style="cursor:pointer;">' +*/
                    '<div class="cg_gallery_comments_div_count'+realId+' cg_gallery_comments_div_count">'+CountC+'</div></div>';
                imageObject.find('.cg_gallery_info').append(commentDiv);

                var rowIdOfRealId = cgJsData[gIndex].vars.rawData[realId]['rowid'];

                for(var key in cgJsData[gIndex].fullImageData){
                    if(cgJsData[gIndex].fullImageData[key]==rowIdOfRealId){
                        cgJsData[gIndex].fullImageData[key][rowIdOfRealId]['CountC'] = CountC;
                    }
                }

            }

            if(addCountC > 0){

                var CountC = parseInt(cgJsData[gIndex].comment[realId]);
                CountC = CountC+parseInt(addCountC);
                cgJsData[gIndex].comment[realId] = CountC;

                cgJsClass.gallery.dynamicOptions.setNewCountToMainImageArray(realId,'CountC',CountC,gIndex);

                jQuery('.cg_gallery_comments_div_icon'+realId).removeClass('cg_gallery_comments_div_icon_on').removeClass('cg_gallery_comments_div_icon_off').addClass(starLook);
                jQuery('.cg_gallery_comments_div_count'+realId).text(CountC);

                for(var key in cgJsData[gIndex].fullImageData){

                    var firstKey = Object.keys(cgJsData[gIndex].fullImageData[key])[0];

                    if(cgJsData[gIndex].fullImageData[key][firstKey]['id']==realId){
                        cgJsData[gIndex].fullImageData[key][firstKey]['CountC'] = CountC;
                        break;
                    }

                }


            }

        }

}


