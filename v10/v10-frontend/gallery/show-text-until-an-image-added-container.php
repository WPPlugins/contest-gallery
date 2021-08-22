<?php

$ShowTextUntilAnImageAdded = '';
if(!empty($options['general']['ShowTextUntilAnImageAdded'])){
    $ShowTextUntilAnImageAdded = contest_gal1ery_convert_for_html_output($options['general']['ShowTextUntilAnImageAdded']);
}

$heredoc = <<<HEREDOC
<div id="cgShowTextUntilAnImageAdded$galeryIDuser" class='cg_hide $cgFeControlsStyle'>
$ShowTextUntilAnImageAdded
</div>
HEREDOC;

echo $heredoc;

?>