cgJsClass.gallery.views.singleViewClickEvents = {
    selection: null,
    range: null,
    sel: null,
    node: null,
    commentTitleBefore: '',
    commentTextBefore: '',
    focusInNoScrollTimeout: 1500,
    init: function ($) {

        function placeCaretAtEnd(el) {
            el.focus();
            if (typeof window.getSelection != "undefined"
                && typeof document.createRange != "undefined") {
                var range = document.createRange();
                range.selectNodeContents(el);
                range.collapse(false);
                var sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);
            } else if (typeof document.body.createTextRange != "undefined") {
                var textRange = document.body.createTextRange();
                textRange.moveToElementText(el);
                textRange.collapse(false);
                textRange.select();
            }
        }

        function getCaretPosition(editableDiv) {
            var caretPos = 0,
                sel, range;
            if (window.getSelection) {
                sel = window.getSelection();
                if (sel.rangeCount) {
                    range = sel.getRangeAt(0);
                    if (range.commonAncestorContainer.parentNode == editableDiv) {
                        caretPos = range.endOffset;
                    }
                }
            } else if (document.selection && document.selection.createRange) {
                range = document.selection.createRange();
                if (range.parentElement() == editableDiv) {
                    var tempEl = document.createElement("span");
                    editableDiv.insertBefore(tempEl, editableDiv.firstChild);
                    var tempRange = range.duplicate();
                    tempRange.moveToElementText(tempEl);
                    tempRange.setEndPoint("EndToEnd", range);
                    caretPos = tempRange.text.length;
                }
            }
            return caretPos;
        }

        function insertTextAtCaret(element,text) {
            var sel, range;
            if (window.getSelection) {
                sel = window.getSelection();
                if (sel.getRangeAt && sel.rangeCount) {
                    range = sel.getRangeAt(0);
                    range.deleteContents();
                    var textNode = document.createTextNode(text);
                    range.insertNode( textNode );
                    range.setStartAfter(textNode);
                }
            } else if (document.selection && document.selection.createRange) {
                document.selection.createRange().text = text;
            }
        }

        var saveSelection = function() {
            if (window.getSelection) {
                cgJsClass.gallery.views.singleViewClickEvents.selection = window.getSelection();
                if (cgJsClass.gallery.views.singleViewClickEvents.selection.getRangeAt && cgJsClass.gallery.views.singleViewClickEvents.selection.rangeCount) {
                    cgJsClass.gallery.views.singleViewClickEvents.range = cgJsClass.gallery.views.singleViewClickEvents.selection.getRangeAt(0);
            //        return sel.getRangeAt(0);
                }
            } else if (document.selection && document.selection.createRange) {
                cgJsClass.gallery.views.singleViewClickEvents.range = document.selection.createRange();
                //return document.selection.createRange();
            }
            return null;
        }

        var restoreSelection = function (range) {
            if (range) {
                if (window.getSelection) {
                    cgJsClass.gallery.views.singleViewClickEvents.selection = window.getSelection();
                    cgJsClass.gallery.views.singleViewClickEvents.selection.removeAllRanges();
                    cgJsClass.gallery.views.singleViewClickEvents.selection.addRange(range);
                } else if (document.selection && range.select) {
                    range.select();
                }
            }
        }

        var update = function() {
            //console.log(getCaretPosition(this));
            getCaretPosition(this);
        };

        $(document).on("input",'.cgCenterDiv .cg-center-image-comments-div-enter-textarea,.cgCenterDiv .cg-center-image-comments-div-enter-title', function (event){

            var $element = $(this);
            var $cgCenterDiv = $element.closest('.cgCenterDiv');
            var $elementHtml = $element.html();

            if(cgJsClass.gallery.vars.regexEmoticons.test($elementHtml)){

                var $cgEmjoisSelects = $element.closest('.cgCenterDiv').find('.cg-emojis-div').first().find('.cg-emoji-select');
                var addEmoticonsArray = $elementHtml.match(cgJsClass.gallery.vars.regexEmoticons);
               // console.log(addEmoticonsArray);

                var isUnallowedEmoticonsUsage = false;

                for(var index in addEmoticonsArray){
                    var isInList = false;
                    $cgEmjoisSelects.each(function (){
                        if(addEmoticonsArray[index]==$(this).attr('data-emoji')){
                            isInList = true;
                            return false;
                        }
                    });
                    if(!isInList){
                        isUnallowedEmoticonsUsage = true;
                        break;
                    }
                }

                if(isUnallowedEmoticonsUsage){
                 //   console.log('yes');
                    if($element.hasClass('cg-center-image-comments-div-enter-textarea')){
                        $element.html(cgJsClass.gallery.views.singleViewClickEvents.commentTextBefore);
                        if($cgCenterDiv.find('.cg-center-image-comments-div-enter-textarea-div .cg-emojis-div').hasClass('cg_hide')){
                            $cgCenterDiv.find('.cg-emojis-add-textarea').click();
                        }
                    } else if($element.hasClass('cg-center-image-comments-div-enter-title')){
                        $element.html(cgJsClass.gallery.views.singleViewClickEvents.commentTitleBefore);
                        if($cgCenterDiv.find('.cg-center-image-comments-div-enter-title-div .cg-emojis-div').hasClass('cg_hide')){
                            $cgCenterDiv.find('.cg-emojis-add-title').click();
                        }
                    }
                    cgJsClass.gallery.function.message.show(cgJsClass.gallery.language.PleaseUseAvailableEmoticons);
                    event.preventDefault();
                    //$element.focusout();
                    placeCaretAtEnd($element.get(0));
                }else{
                  //  console.log('no1');

                    var $div = $element.find('div');

                    if($div.length){// then enter must be clicked
                        var textOfDiv = $div.text();
                        $div.remove();
                        insertTextAtCaret($element.get(0),'\n\n');
                        event.preventDefault();
                        if(cgJsClass.gallery.vars.isSafari){
                            //         placeCaretAtEnd($element.get(0));// is required for safari, otherwise does not jump to next line after double enter
                        }
                        $element.focus();
                        placeCaretAtEnd($element.get(0));
                        insertTextAtCaret($element.get(0),textOfDiv);
                    }

                    if($element.hasClass('cg-center-image-comments-div-enter-textarea')){
                        cgJsClass.gallery.views.singleViewClickEvents.commentTextBefore = $elementHtml;
                    } else if($element.hasClass('cg-center-image-comments-div-enter-title')){
                        cgJsClass.gallery.views.singleViewClickEvents.commentTitleBefore = $elementHtml;
                    }


                }

          }else{

                var $div = $element.find('div');

                if($div.length){// then enter must be clicked
                    var textOfDiv = $div.text();
                    $div.remove();
                    insertTextAtCaret($element.get(0),'\n\n');
                    event.preventDefault();
                    if(cgJsClass.gallery.vars.isSafari){
                        //         placeCaretAtEnd($element.get(0));// is required for safari, otherwise does not jump to next line after double enter
                    }
                    $element.focus();
                    placeCaretAtEnd($element.get(0));
                    insertTextAtCaret($element.get(0),textOfDiv);
                }

                //console.log('no2');
                if($element.hasClass('cg-center-image-comments-div-enter-textarea')){
                    cgJsClass.gallery.views.singleViewClickEvents.commentTextBefore = $elementHtml;
                } else if($element.hasClass('cg-center-image-comments-div-enter-title')){
                    cgJsClass.gallery.views.singleViewClickEvents.commentTitleBefore = $elementHtml;
                }

            }

        });

        //$(document).on("mousedown mouseup keydown keyup",'.cgCenterDiv .cg-center-image-comments-div-enter-textarea,.cgCenterDiv .cg-center-image-comments-div-enter-title', saveSelection);
        $(document).on("mousedown mouseup keydown keyup",'.cgCenterDiv .cg-center-image-comments-div-enter-textarea,.cgCenterDiv .cg-center-image-comments-div-enter-title', function (event){
            saveSelection();

//           if((event.type=='keydown' || event.type=='keyup')){
           //     if(event.keyCode=='13'){
                    //event.preventDefault();
                    //document.execCommand('insertHTML', false, '<br><br>');
                    //return false;
                  //  return false;
                //    var $element = $(this);
             //       setTimeout(function (){
               //         $element.find('div').remove();
                        //insertTextAtCaret($element.get(0),'\n');// @toDo insert new simple line just by clicking enter without removing further content
             //       },10);
          //      }
   //         }

        });


        /* $(document).on('keypress', '.cgCenterDiv .cg-center-image-comments-div-enter-textarea', function (event) {
            if(event.keyCode=='13'){
                var $element = $(this);
                 insertTextAtCaret($element.get(0),'\n\n');
                event.preventDefault();
                setTimeout(function (){
                    $element.find('div').remove();
                     if(cgJsClass.gallery.vars.isSafari){
                         placeCaretAtEnd($element.get(0));// is required for safari, otherwise does not jump to next line after double enter
                     }
                },10);
            }
         });*/

        $(document).on('click','.cg-emoji-select',function () {
        //    $(this).closest('.cg-center-image-comments-div-enter-textarea-div').find('.cg-center-image-comments-div-enter-textarea').append($(this).attr('data-emoji'));
            restoreSelection(cgJsClass.gallery.views.singleViewClickEvents.range);
            var $contentEditable = $(this).closest('.cg-center-image-comments-div-enter-container').find('.cg-center-image-comments-div-enter-contenteditable');
            var length = $contentEditable.text().length + $contentEditable.find('img').length;

            if($contentEditable.hasClass('cg-center-image-comments-div-enter-title')){
                if(length >= 100) {
                    return;
                }else{
                    $contentEditable.closest('.cg-center-image-comments-div-enter-title-div').find('.cg-center-image-comments-div-enter-counter').text(99-length-1);
                }
            }else if($contentEditable.hasClass('cg-center-image-comments-div-enter-textarea')){
                if(length >= 1000) {
                    return;
                }else{
                    $contentEditable.closest('.cg-center-image-comments-div-enter-textarea-div').find('.cg-center-image-comments-div-enter-counter').text(999-length-1);
                }
            }
            insertTextAtCaret($contentEditable.get(0),$(this).attr('data-emoji'));
            insertTextAtCaret($contentEditable.get(0),' ');// do it again and move caret after inserted element!

            if($contentEditable.hasClass('cg-center-image-comments-div-enter-textarea')){
                cgJsClass.gallery.views.singleViewClickEvents.commentTextBefore = $contentEditable.html();
            } else if($contentEditable.hasClass('cg-center-image-comments-div-enter-title')){
                cgJsClass.gallery.views.singleViewClickEvents.commentTitleBefore = $contentEditable.html();
            }

        });

        $(document).on('click','.cg-emojis-add.cg-emojis-add-textarea,.cg-emojis-add.cg-emojis-add-title',function () {

            var $cgCenterImageCommentsDivEnterContainer = $(this).closest('.cg-center-image-comments-div-enter-container');

            var $cgEmojisDiv = $cgCenterImageCommentsDivEnterContainer.find('.cg-emojis-div');

            if($(this).hasClass('cg-emojis-add-textarea')){
                $(this).closest('.cg-center-image-comments-div-enter').find('.cg-center-image-comments-div-enter-title-div .cg-emojis-div').addClass('cg_hide');
            }else if($(this).hasClass('cg-emojis-add-title')){
                $(this).closest('.cg-center-image-comments-div-enter').find('.cg-center-image-comments-div-enter-textarea-div .cg-emojis-div').addClass('cg_hide');
            }

            if($cgEmojisDiv.hasClass('cg_hide')){
                $cgEmojisDiv.removeClass('cg_hide');
            }else{
                $cgEmojisDiv.addClass('cg_hide');
            }

        });

        // ENTER title events (input)

        $(document).on('keydown', '.cg-center-image-comments-div-enter-title',function(event) { //Prevent on paste as well

            if (event.which === 13) {// prevent enter click
                event.preventDefault();
            }

            var length = $(this).text().length;

            //You can add delete key event code as well over here for windows users.
            if(length >= 100 && event.keyCode != 8) {
                event.preventDefault();
            }else{
                $(this).closest('.cg-center-image-comments-div-enter-title-div').find('.cg-center-image-comments-div-enter-counter').text(99-length);
            }

        });

        $(document).on('focusin', '.cg-center-image-comments-div-enter-title',function(event) { //Prevent on paste as well
            if(cgJsClass.gallery.vars.isMobile){// otherwise might scroll to bottom or top during opening of keyboard!!!!!
                $('body > .mainCGdivHelperParent').addClass('cg_no_scroll');
                setTimeout(function (){
                    $('body > .mainCGdivHelperParent').removeClass('cg_no_scroll');
                },cgJsClass.gallery.views.singleViewClickEvents.focusInNoScrollTimeout);
            }
            $(this).closest('.cg-center-image-comments-div-enter').find('.cg-center-image-comments-div-enter-textarea-div .cg-emojis-div').addClass('cg_hide');
        });

        $(document).on('paste', '.cg-center-image-comments-div-enter-title',function(event) { //Prevent on paste as well
            //You can add delete key event code as well over here for windows users.
            var length = $(this).text().length;
            if(length >= 100) {
                event.preventDefault();
            }else{
                $(this).closest('.cg-center-image-comments-div-enter-title-div').find('.cg-center-image-comments-div-enter-counter').text(99-length);
            }
        });

        $(document).on('change', '.cg-center-image-comments-div-enter-title',function(event) { //Prevent on paste as well
            var length = $(this).text().length;
            //You can add delete key event code as well over here for windows users.
            if(length >= 100 && event.keyCode != 8) {
                $(this).text($(this).text().substr(0,100));
            }else{
                $(this).closest('.cg-center-image-comments-div-enter-title-div').find('.cg-center-image-comments-div-enter-counter').text(99-length);
            }
        });

        // ENTER title events (input) ---- END

        // ENTER textarea events (textarea)

        $(document).on('keydown', '.cg-center-image-comments-div-enter-textarea',function(event) { //Prevent on paste as well
            var length = $(this).text().length + $(this).find('img').length;
            //You can add delete key event code as well over here for windows users.
            if(length >= 1000 && event.keyCode != 8) {
                event.preventDefault();
            }else{
                $(this).closest('.cg-center-image-comments-div-enter-textarea-div').find('.cg-center-image-comments-div-enter-counter').text(999-length);
            }
        });

        $(document).on('touchstart','.cg-center-image-comments-div-enter-textarea', function(event){

            event.preventDefault();

        });

        $(document).on('focusin', '.cg-center-image-comments-div-enter-textarea',function(event) { //Prevent on paste as well

            if(cgJsClass.gallery.vars.isMobile){// otherwise might scroll to bottom or top during opening of keyboard!!!!!
/*
                var $mainCGallery  = $(this).closest('.mainCGallery');
                var $cgCenterDiv = $(this).closest('.cgCenterDiv');
                var $cgCenterImageCommentsDivEnterTitle = $cgCenterDiv.find('.cg-center-image-comments-div-enter-title');*/

            //    $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-title:not([id='+$cgCenterImageCommentsDivEnterTitle.attr('id')+'])').removeAttr('contenteditable');
             //   $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-textarea:not([id='+$(this).attr('id')+'])').removeAttr('contenteditable');

         //       $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-title:not([id='+$cgCenterImageCommentsDivEnterTitle.attr('id')+'])').addClass('cg_hide');
           //     $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-textarea:not([id='+$(this).attr('id')+'])').addClass('cg_hide');

           /*     $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-title:not([id='+$cgCenterImageCommentsDivEnterTitle.attr('id')+']),.cgCenterDiv:visible .cg-center-image-comments-div-enter-textarea:not([id='+$(this).attr('id')+'])').each(function(){
                    var $element = $(this);
                    var $clone = $(this).clone();
                    $clone.removeAttr('contenteditable id maxlength');
                    $clone.removeClass('cg-center-image-comments-div-enter-textarea cg-center-image-comments-div-enter-contenteditable');
                    $clone.addClass('cg-center-image-comments-div-enter-clone');
                    $clone.css({
                        'height':$element.css('height'),
                        'border':$element.css('border'),
                        'border-radius':$element.css('border-radius'),
                        'padding':$element.css('padding'),
                        'padding':$element.css('margin'),
                        'box-shadow':$element.css('box-shadow'),
                        'background-color':'white'
                    });
                    $clone.insertAfter($element);
                    $element.addClass('cg_hide')
                });*/

                var $mainCGdivHelperParent = $('body > .mainCGdivHelperParent');// otherwise might scroll to bottom or top during opening of keyboard!!!!!

                if(!$mainCGdivHelperParent.hasClass('cg_no_scroll')){
                    $mainCGdivHelperParent.addClass('cg_no_scroll');
                setTimeout(function (){
                        $mainCGdivHelperParent.removeClass('cg_no_scroll');
                    },cgJsClass.gallery.views.singleViewClickEvents.focusInNoScrollTimeout);
            }

            }

            $(this).closest('.cg-center-image-comments-div-enter').find('.cg-center-image-comments-div-enter-title-div .cg-emojis-div').addClass('cg_hide');

        });

     /*   $(document).on('focusout', '.cg-center-image-comments-div-enter-textarea',function(event) { //Prevent on paste as well

            if(cgJsClass.gallery.vars.isMobile){// otherwise might scroll to bottom or top during opening of keyboard!!!!!
                var $mainCGallery  = $(this).closest('.mainCGallery');
                var $cgCenterDiv = $(this).closest('.cgCenterDiv');
                var $cgCenterImageCommentsDivEnterTitle = $cgCenterDiv.find('.cg-center-image-comments-div-enter-title');

             //   $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-title:not([id='+$cgCenterImageCommentsDivEnterTitle.attr('id')+'])').attr('contenteditable','true');
            //   $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-textarea:not([id='+$(this).attr('id')+'])').attr('contenteditable','true');

                $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-title:not([id='+$cgCenterImageCommentsDivEnterTitle.attr('id')+'])').removeClass('cg_hide');
                $mainCGallery.find('.cgCenterDiv:visible .cg-center-image-comments-div-enter-textarea:not([id='+$(this).attr('id')+'])').removeClass('cg_hide');
                $mainCGallery.find('.cg-center-image-comments-div-enter-clone').remove();
            }

        });*/

        $(document).on('paste', '.cg-center-image-comments-div-enter-textarea',function(event) { //Prevent on paste as well
            var length = $(this).text().length + $(this).find('img').length;
            //You can add delete key event code as well over here for windows users.
            if(length >= 1000) {
                event.preventDefault();
            }else{
                $(this).closest('.cg-center-image-comments-div-enter-textarea-div').find('.cg-center-image-comments-div-enter-counter').text(999-length);
            }
        });

        $(document).on('change', '.cg-center-image-comments-div-enter-textarea',function(event) { //Prevent on paste as well
            var length = $(this).text().length + $(this).find('img').length;
            //You can add delete key event code as well over here for windows users.
            if(length >= 1000) {
                $(this).text($(this).text().substr(0,1000));
            }else{
                $(this).closest('.cg-center-image-comments-div-enter-textarea-div').find('.cg-center-image-comments-div-enter-counter').text(999-length);
            }
        });

        // ENTER textarea events (textarea) --- END




        $(document).on('click','.cg-image-image-href-to-copy',function () {

            var imageUrl = cgJsClass.gallery.views.singleView.createImageUrl($(this).attr('data-cg-gid'),$(this).attr('data-cg-real-id'),true);

            var el = document.createElement('textarea');
            el.value = imageUrl;
            el.setAttribute('readonly', '');
            el.style.position = 'absolute';
            el.style.left = '-9999px';
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);

            cgJsClass.gallery.function.message.show(cgJsClass.gallery.language.ImageLinkCopied);

        });

        $(document).on('click','.cg-center-image-info-edit-icon-container',function () {

            if(!$(this).hasClass('cg_edit_started')){
                var $cgCenterDiv = $(this).closest('.cgCenterDiv ');
                cgJsClass.gallery.views.singleViewFunctions.editOpenInfoUserGallery($,this,$cgCenterDiv);
            }else{
                var $cgCenterDiv = $(this).closest('.cgCenterDiv ');
                cgJsClass.gallery.views.singleViewFunctions.editCloseInfoUserGallery($cgCenterDiv);
            }

        });

        $(document).on('click','.cg-center-image-info-save-text',function () {

            cgJsClass.gallery.user.editImageDataProcess($(this));

        });

        $(document).on('input paste','.cg-field-id-input-content.hasDatepicker',function (e) {
            this.value = '';
            return;
        });

        $(document).on('click','.cg-center-image-info-div-title .cg-center-image-comments-div-add-comment',function () {
            cgJsClass.gallery.views.singleViewFunctions.showCommentsAreaOnAddCommentClick($(this));
        });

        $(document).on('click','.cg-center-image-comments-div-parent > .cg-center-image-comments-div-add-comment',function () {
            cgJsClass.gallery.views.singleViewFunctions.showCommentsAreaOnAddCommentClick($(this));
        });

        $(document).on('click','.cg-center-image-close',function () {

            var gid = $(this).closest('.cgCenterDiv').attr('data-cg-gid');
            var realId = $(this).attr('data-cg-actual-realId');

            cgJsClass.gallery.views.close(gid,false,realId);

        });

        $(document).on('click','.cg-center-arrow-left',function () {

            jQuery(window).off('hashchange');
            cgJsClass.gallery.vars.keypressStartInSeconds = new Date().getTime()/1000;

            // braucht man zur Orientierung zwecks hash change
            cgJsClass.gallery.vars.showImageClicked = true;

            var gid = $(this).closest('.cgCenterDiv').attr('data-cg-gid');

            var order = parseInt(cgJsData[gid].vars.openedGalleryImageOrder)-1;

            //cgJsClass.gallery.views.singleViewFunctions.setSliderMargin(order,gid,'left');
            cgJsClass.gallery.views.functions.appendAndRemoveImagesInSlider(gid,order,cgJsData[gid].vars.maximumVisibleImagesInSlider,cgJsData[gid].vars.mainCGslider);

            cgJsClass.gallery.views.singleView.openImage($,order,false,gid,'left');

            cgJsClass.gallery.hashchange.activateHashChangeEvent();

        });

        $(document).on('click','.cg-center-arrow-right',function () {

            jQuery(window).off('hashchange');
            cgJsClass.gallery.vars.keypressStartInSeconds = new Date().getTime()/1000;

            // braucht man zur Orientierung zwecks hash change
            cgJsClass.gallery.vars.showImageClicked = true;

            var gid = $(this).closest('.cgCenterDiv').attr('data-cg-gid');

            var order = parseInt(cgJsData[gid].vars.openedGalleryImageOrder)+1;

            // cgJsClass.gallery.views.singleViewFunctions.setSliderMargin(order,gid,'right');
            cgJsClass.gallery.views.functions.appendAndRemoveImagesInSlider(gid,order,cgJsData[gid].vars.maximumVisibleImagesInSlider,cgJsData[gid].vars.mainCGslider);

            cgJsClass.gallery.views.singleView.openImage($,order,false,gid,'right');

            cgJsClass.gallery.hashchange.activateHashChangeEvent();

        });

        $(document).on('click','.cg_show_href_target_blank',function (e) {

            if(cgJsClass.gallery.vars.dom.body.hasClass('cg_gallery_rating_div_five_star_details_is_opened') || $(e.target).closest('.cg_gallery_rating_div_five_star_details').length){
                e.preventDefault();
                return;
            }
        });

        $(document).on('click', '.cg_append, .cg_gallery_info, .cg_gallery_info_title, div[id^="cg_show"] .cg_gallery_info', function(e){

            if($(e.target).hasClass('cg_delete_user_image')){
                return;
            }

            if($(this).hasClass('cg_gallery_info_href') || $(e.target).closest('.cg_gallery_info_href').length){
                return;
            }

            var $mainCGallery = $(this).closest('.mainCGallery');
            var $mainCGslider = $mainCGallery.find('.mainCGslider');

            var gid = $mainCGallery.attr('data-cg-gid');

            if(cgJsData[gid].vars.isUserGallery){
                //  because click might in delete div which is placed in center div image parent
                if($(e.target).closest('.cg-center-image-parent').length){
                    return;
                }
            }

            if(cgJsData[gid].options.pro.IsModernFiveStar==1 && cgJsData[gid].options.general.RatingOutGallery==1 && cgJsClass.gallery.vars.isMobile && !$(this).hasClass('cg-pass-through') && !cgJsClass.gallery.vars.passThrough){

                if(($(e.target).closest('.cg_gallery_rating_div_child').length==1 && $(e.target).closest('.cg-center-image-rating-div').length==0)
                    || ($(e.target).hasClass('.cg_gallery_rating_div_child') && $(e.target).closest('.cg-center-image-rating-div').length==0)){

                    if(!$mainCGslider.length){
                        return;
                    }
                }

            }

            if(cgJsData[gid].options.pro.IsModernFiveStar==1 && cgJsData[gid].options.general.AllowRating==1){
                if($mainCGslider.length>=1){
                    var $cg_show = $(this).closest('.cg_show');
                    if($cg_show.length>=1){
                        if(cgJsData[gid].options.general.FullSizeImageOutGallery!=1 && cgJsData[gid].options.general.OnlyGalleryView!=1){
                            $cg_show.find('.cg_gallery_rating_div_five_star_details').addClass('cg_hide');
                        }
                    }
                }
            }

            $(this).removeClass('cg-pass-through');
            cgJsClass.gallery.vars.passThrough = false;

            // braucht man zur Orientierung zwecks hash change
            cgJsClass.gallery.vars.showImageClicked = true;

            cgJsClass.gallery.function.general.tools.checkErrorAbort(gid);

            var sliderView = false;

            if(cgJsData[gid].vars.currentLook=='slider'){
                sliderView = true;
            }

            if(cgJsData[gid].options.general.FullSizeImageOutGallery==1 && sliderView == false){
                return;
            }

            if(cgJsData[gid].options.general.OnlyGalleryView==1 && sliderView == false){
                return;
            }

            e.preventDefault();

            var $element = $(this);
            var order = $element.closest('.cg_show').attr('data-cg-order');
            cgJsClass.gallery.views.functions.appendAndRemoveImagesInSlider(gid,order,cgJsData[gid].vars.maximumVisibleImagesInSlider,cgJsData[gid].vars.mainCGslider);
            var firstKey = Object.keys(cgJsData[gid].image[order])[0];
            var realId = cgJsData[gid].image[order][firstKey]['id'];
            var isGalleryOpened = false;

            var initFullWindow = false;

            if(cgJsData[gid].options.pro.SliderFullWindow==1 || cgJsData[gid].options.visual.BlogLookFullWindow==1){// has to be set to false then that always opens full window
                initFullWindow = true;
            }

          //  console.trace();

            if(((cgJsData[gid].options.general.FullSizeSlideOutStart==1 || cgJsData[gid].options.pro.SliderFullWindow==1 || cgJsData[gid].options.visual.BlogLookFullWindow==1)
                && !cgJsClass.gallery.vars.fullwindow
                && !cgJsData[gid].vars.galleryAlreadyFullWindow)
                ||(!cgJsClass.gallery.vars.fullwindow && initFullWindow==true)
            ){

                // cgJsData[gid].vars.galleryAlreadyFullWindow ganz wichtig!
                // check if is not slider view or blog view already,
                // has only to be done for thumb, row or height view
                if(!sliderView && cgJsData[gid].vars.currentLook!='blog'){

                    // then rating must be clicked!!!!! SAME CONDITION IS BELOW, HAS TO BE SUMERRIZED
                    if(typeof $element.find('.cg_rate_star')[ 0 ] == 'undefined' && $element.hasClass('cg_gallery_info')){

                        if(cgJsClass.gallery.function.general.tools.checkIfNoRating(gid)){
                            cgJsData[gid].vars.openedRealId = realId;
                            cgJsClass.gallery.views.fullwindow.openFunction(gid,$('<div data-cg-real-id="'+realId+'"></div>'));
                        }else{
                            return;
                        }

                    }else{

                        cgJsData[gid].vars.openedRealId = realId;
                        cgJsClass.gallery.views.fullwindow.openFunction(gid,$('<div data-cg-real-id="'+realId+'"></div>'));

                    }

                    // jQuery('#cg_append'+realId+'').click();
                    return;
                }

            }
            var isGalleryOpenedSliderLook = false;

            if($element.hasClass('cg_open_gallery')){
                $element.removeClass('cg_open_gallery');
                isGalleryOpened = true;
            }
            if($element.hasClass('cg_open_gallery_slider_look')){

                $element.removeClass('cg_open_gallery_slider_look');

                if(sliderView==true){
                    isGalleryOpenedSliderLook = true;
                }
            }

            var direction = undefined;
            if(typeof cgJsData[gid].vars.openedGalleryImageOrder != null){
                if(parseInt(order) >= parseInt(cgJsData[gid].vars.openedGalleryImageOrder)){
                    direction = 'right';
                }
                if(parseInt(order) < parseInt(cgJsData[gid].vars.openedGalleryImageOrder)){
                    direction = 'left';
                }
            }

            //cgJsClass.gallery.views.singleViewFunctions.setSliderMargin(order,gid,direction,isGalleryOpenedSliderLook,realId);

            // then rating must be clicked!!!!!
            if(typeof $element.find('.cg_rate_star')[ 0 ] == 'undefined' && $element.hasClass('cg_gallery_info')){

                if(cgJsClass.gallery.function.general.tools.checkIfNoRating(gid)){
                    cgJsClass.gallery.views.singleView.openImage($,order,false,gid,direction,isGalleryOpened,isGalleryOpenedSliderLook);
                }else{
                    return;
                }

            }else{
                cgJsClass.gallery.views.singleView.openImage($,order,false,gid,direction,isGalleryOpened,isGalleryOpenedSliderLook);
            }

        });


        jQuery(document).on('click','.cg-center-image-comments-div-show-more-comments',function () {

            var $element = jQuery(this);
            var $cgCenterDiv = $element.closest('.cgCenterDiv');

            if($element.hasClass('cg-center-image-show-more-expanded')){
                $cgCenterDiv.find('.cg-center-image-comments-div-parent-parent').removeClass('cg-center-image-show-more-expanded');
                $cgCenterDiv.find('.cg-center-image-comments-div-parent').removeClass('cg-center-image-show-more-expanded');
                $element.removeClass('cg-center-image-show-more-expanded');
            }else{
                $cgCenterDiv.find('.cg-center-image-comments-div-parent-parent').addClass('cg-center-image-show-more-expanded');
                $cgCenterDiv.find('.cg-center-image-comments-div-parent').addClass('cg-center-image-show-more-expanded');
                $element.addClass('cg-center-image-show-more-expanded');
            }


        });


        jQuery(document).on('click','.cg-center-image-comments-div-show-more-info',function () {

            var $element = jQuery(this);
            var $cgCenterDiv = $element.closest('.cgCenterDiv');

            if($element.hasClass('cg-center-image-show-more-expanded')){
                $cgCenterDiv.find('.cg-center-image-info-div-parent-parent').removeClass('cg-center-image-show-more-expanded');
                $cgCenterDiv.find('.cg-center-image-info-div-container').removeClass('cg-center-image-show-more-expanded');
                $element.removeClass('cg-center-image-show-more-expanded');
            }else{
                $cgCenterDiv.find('.cg-center-image-info-div-parent-parent').addClass('cg-center-image-show-more-expanded');
                $cgCenterDiv.find('.cg-center-image-info-div-container').addClass('cg-center-image-show-more-expanded');
                $element.addClass('cg-center-image-show-more-expanded');
            }

        });

    }
};