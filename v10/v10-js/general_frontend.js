if(typeof cgJsClass === 'undefined'){
    cgJsClass = {};
}

cgJsClass.gallery = cgJsClass.gallery || {};
cgJsClass.gallery.function = cgJsClass.gallery.function  || {};
cgJsClass.gallery.function.message = cgJsClass.gallery.function.message  || {};
cgJsClass.gallery.function.general = cgJsClass.gallery.function.general  || {};
cgJsClass.gallery.function.general.tools = cgJsClass.gallery.function.general.tools  || {};
cgJsClass.gallery.vars = cgJsClass.gallery.vars  || {};
cgJsClass.gallery.vars.messageContainerShown=false;
cgJsClass.gallery.user = cgJsClass.gallery.user  || {};
cgJsClass.gallery.dynamicOptions = cgJsClass.gallery.dynamicOptions  || {};
cgJsClass.gallery.uploadGeneral = cgJsClass.gallery.uploadGeneral ||  {};


var contGallSubmitLoaderShow = function ($,$field) {

    // position for loader will be calculated
    var $loader = $field.parent().find('.cg_form_div_image_upload_preview_loader_container');
    var widthSubmitButton = $field.width();
    var heightSubmitButton = $field.height();
    /*            console.log('width')
                console.log($field.position().left);
                console.log(parseInt($field.css('marginLeft')));*/
    $loader.css('visibility','hidden');
    $loader.removeClass('cg_hide');
    /*            console.log($field.outerWidth());
                console.log($loader.outerWidth());
                console.log('height')
                console.log($field.position().top);
                console.log(parseInt($field.css('marginTop')));
                console.log($field.outerHeight());
                console.log($loader.outerHeight());*/
    var left = $field.position().left+parseInt($field.css('marginLeft'))+($field.outerWidth()/2-$loader.outerWidth()/2);
    var top = $field.position().top+parseInt($field.css('marginTop'))+(($field.outerHeight()-$loader.outerHeight())/2);
    $field.val('');
    $field.width(widthSubmitButton);
    $field.height(heightSubmitButton);
    $field.addClass('cg_pointer_events_none');
    $loader.css({
        'top' : top+'px',
        'left' : left+'px',
        'visibility' : 'visible',
    }).addClass('cg_pointer_events_none');
    $loader.closest('#cg_upload_form_container').addClass('cg_pointer_events_none');

};

var contGallSubmitLoaderHide = function ($,$field,value) {

    $field.removeClass('cg_pointer_events_none');
    if(value){
    $field.val(value);
    }
    var $loader = $field.parent().find('.cg_form_div_image_upload_preview_loader_container');
    $loader.addClass('cg_hide');

};

var contGallRemoveNotRequiredCgMessagesContainerAppendUniqueOne = function ($) {

    if(!cgJsClass.gallery.vars.isCgMessagesContainerPrepared){

        // create unique and only one messages container!
        var $cg_messages_container = $('.cg_messages_container');
        var $cgMessagesContainer = $cg_messages_container.first().clone();
        cgJsClass.gallery.vars.dom.body.prepend($cgMessagesContainer);
        $cg_messages_container.remove();
        cgJsClass.gallery.vars.cgMessagesContainer = $cgMessagesContainer;
        cgJsClass.gallery.vars.isCgMessagesContainerPrepared = true;

    }

};

var contGallRemoveNotRequiredCgMessagesContainerAppendUniqueOnePro = function ($) {

    if(!cgJsClass.gallery.vars.isCgMessagesContainerPreparedPro){

        // create unique and only one messages container!
        var $cg_messages_container = $('.cg_messages_container_pro');
        var $cgMessagesContainer = $cg_messages_container.first().clone();
        cgJsClass.gallery.vars.dom.body.prepend($cgMessagesContainer);
        $cg_messages_container.remove();

        cgJsClass.gallery.vars.cgMessagesContainerPro = $cgMessagesContainer;

        cgJsClass.gallery.vars.isCgMessagesContainerPreparedPro = true;

    }

};

var cgGetRealdIds = function ($cgRealIdsHiddenInputs,$cgUploadFormInputWithGalleryId) {

    var realGidsString = '';
    var realGidsArray = [];

    $cgRealIdsHiddenInputs.each(function (){
        if(!realGidsString){
            realGidsString += jQuery(this).val();
            realGidsArray.push(jQuery(this).val());
        }else{
            realGidsString += ','+jQuery(this).val();
            realGidsArray.push(jQuery(this).val());
        }
    });

    // then must be for checking upload counts
    if($cgUploadFormInputWithGalleryId){
        if($cgUploadFormInputWithGalleryId.length){
            if(realGidsArray.indexOf($cgUploadFormInputWithGalleryId.val())===-1){
                realGidsString += ','+$cgUploadFormInputWithGalleryId.val();
            }
        }
    }

    return realGidsString;

};

var cgCheckIfLoggedInAfterGoogleSignIn = function () {

    jQuery(document).ready(function($){
        if(!cgJsClass.gallery.vars.isCgMessagesContainerPrepared){
            cgJsClass.gallery.vars.dom = cgJsClass.gallery.vars.dom || {};
            if(!cgJsClass.gallery.vars.dom.body){
                cgJsClass.gallery.vars.dom.body = $('body');
            }
            if(!cgJsClass.gallery.vars.dom.html){
                cgJsClass.gallery.vars.dom.html = $('html');
            }
            contGallRemoveNotRequiredCgMessagesContainerAppendUniqueOne(jQuery);
            contGallRemoveNotRequiredCgMessagesContainerAppendUniqueOnePro(jQuery);
        }

        if(localStorage.getItem('cgSignedIn')){
            localStorage.removeItem('cgSignedIn');
        }

    });

};

cgCheckIfLoggedInAfterGoogleSignIn();

