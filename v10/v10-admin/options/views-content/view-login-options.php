<?php

echo <<<HEREDOC
<div class='cg_view_container'>
HEREDOC;

echo <<<HEREDOC
    <div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Login form shortcode <b>visual</b> configuration</p>
        <div class="cg_view_options_row">
            <div class="cg_view_option cg_view_option_100_percent" id="BorderRadiusContainer">
                <div class="cg_view_option_title">
                    <p style="margin-right: -30px;">Round borders form container and and field inputs</p>
                </div>
                <div class="cg_view_option_checkbox cg_view_option_checked">
                    <input type="checkbox" name="BorderRadiusLogin" id="BorderRadiusLogin" $BorderRadiusLogin>
                </div>
            </div>
    </div>
     <div class='cg_view_options_row '  >
                <div class='cg_view_option cg_view_option_full_width cg_border_top_none'>
                    <div class='cg_view_option_title'>
                        <p>Background, fields and font color style</p>
                    </div>
                    <div class='cg_view_option_radio_multiple'>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Bright style
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="FeControlsStyleWhiteLogin" class="FeControlsStyleWhiteLogin cg_view_option_radio_multiple_input_field" $FeControlsStyleWhiteLogin value="white"/>
                            </div>
                        </div>
                        <div class='cg_view_option_radio_multiple_container'>
                            <div class='cg_view_option_radio_multiple_title'>
                                Dark style
                            </div>
                            <div class='cg_view_option_radio_multiple_input'>
                                <input type="radio" name="FeControlsStyleBlackLogin" class="FeControlsStyleBlackLogin cg_view_option_radio_multiple_input_field" $FeControlsStyleBlackLogin value="black">
                            </div>
                        </div>
                </div>
            </div>
</div>
    </div>
HEREDOC;

echo <<<HEREDOC
    <div class='cg_view_options_rows_container'>
        <p class='cg_view_options_rows_container_title'>Login options</p>
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_100_percent $cgProFalse" id="ForwardAfterLoginUrlCheckContainer">
                <div class="cg_view_option_title">
                    <p>Forward to another page after login</p>
                </div>
                <div class="cg_view_option_radio">
                    <input id='ForwardAfterLoginUrlCheck' type='radio' name='ForwardAfterLoginUrlCheck' $ForwardAfterLoginUrlCheck >
                </div>
            </div>
        </div>
HEREDOC;

echo <<<HEREDOC
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse" id="ForwardAfterLoginUrlContainer">
                <div class="cg_view_option_title">
                    <p>Forward to URL</p>
                </div>
                <div class="cg_view_option_input">
                    <input id="ForwardAfterLoginUrl" placeholder="$get_site_url" type="text" name="ForwardAfterLoginUrl" maxlength="999" value="$ForwardAfterLoginUrl"/>
                </div>
            </div>
        </div>
HEREDOC;


echo <<<HEREDOC
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_100_percent cg_border_top_none $cgProFalse" id="ForwardAfterLoginTextCheckContainer">
                <div class="cg_view_option_title">
                    <p>Confirmation text on same site after login</p>
                </div>
                <div class="cg_view_option_radio">
                    <input id='ForwardAfterLoginTextCheck' type='radio' class='$cgProFalse' name='ForwardAfterLoginTextCheck' $ForwardAfterLoginTextCheck >
                </div>
            </div>
        </div>
HEREDOC;


echo <<<HEREDOC
        <div class='cg_view_options_row'>
            <div class="cg_view_option cg_view_option_full_width cg_border_top_none $cgProFalse" id="wp-ForwardAfterLoginText-wrap-Container">
                <div class="cg_view_option_title">
                    <p>Confirmation Text after login</p>
                </div>
                <div class="cg_view_option_html">
                    <textarea class='cg-wp-editor-template' id='ForwardAfterLoginText'  name='ForwardAfterLoginText'>$ForwardAfterLoginText</textarea>
                </div>
            </div>
        </div>
        </div>
HEREDOC;


echo <<<HEREDOC
</div>
HEREDOC;


