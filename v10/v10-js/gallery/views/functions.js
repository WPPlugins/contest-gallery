cgJsClass.gallery.views.functions = {
    checkAndAppendFromSliderToGallery: function ($mainCGallery,$mainCGslider) {
        var appendNew = false;

        if($mainCGallery.find('> .cg_show').length<1){// then must come from slider look
            //  $('#mainCGallery'+gid).addClass('cg_hidden');
            $mainCGslider.find('.cg_show').appendTo($mainCGallery);
            appendNew = true;

        }

        return appendNew;

    }
};