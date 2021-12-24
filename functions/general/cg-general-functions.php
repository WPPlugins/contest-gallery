<?php

if(!function_exists('cg_check_headers_sent')){
    function cg_check_headers_sent(){
        if(headers_sent()){
            ?>
            <script data-cg-processing="true">
                cgJsClass.gallery.function.message.show('Some other plugin have already sent headers. Login not possible.');
            </script>
            <?php
            return true;
        }else{
            return false;
        }
    }
}

?>