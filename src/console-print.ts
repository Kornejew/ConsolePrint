import { Icon } from "./model/icon";
import { Color } from "./model/color";

const EMPTY_STRING = '';

/**
 * A simple console printer for node that provides predifined styles for different outputs to the console.
 *
 * @param useIcons If true adds a icon infront of the output of each line depending on the type of output. Default true.
 * @param closeByNewLine If true adds a new line after each output. Default true.
 */
export class ConsolePrint {
    closeByNewLine: boolean;
    useIcons: boolean;
    logsTitle = 'LOGS'
    warningsTitle = 'WARNINGS'
    errorsTitle = 'ERRORS'
    informationsTitle = 'INFORMATIONS'
    successesTitle = 'SUCCESS'
    debugsTitle = 'DEBUG'
    assertsTitle = 'ASSERT'

    constructor(useIcons?: boolean, closeByNewLine?: boolean) {
        this.useIcons = useIcons ?? true;
        this.closeByNewLine = closeByNewLine ?? true;
    }

    /**
     * Clears the previous console output.
     */
    public clear() {
        console.clear()
    }

    /**
     * Prints one or more messages to the console.
     */
    public log(...strings: string[]): void {
        const fg = Color.WHITE;
        const bg = Color.TRANSPARENT;
        const icon = Icon.LOG;
        const groupTile = ` ${this.logsTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item, Color.RESET)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`)
        }
    }

    public warn(...strings: string[]): void {
        const fg = Color.YELLOW;
        const bg = Color.TRANSPARENT;
        const icon = Icon.WARNING;
        const groupTile = ` ${this.warningsTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item, Color.RESET)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`);
        }
    }

    public error(...strings: string[]): void {
        const fg = Color.RED;
        const bg = Color.TRANSPARENT;
        const icon = Icon.ERROR;
        const groupTile = ` ${this.errorsTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`);
        }
    }

    public info(...strings: string[]): void {
        const fg = Color.BLUE;
        const bg = Color.TRANSPARENT;
        const icon = Icon.INFO;
        const groupTile = ` ${this.informationsTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`);
        }
    }

    public success(...strings: string[]): void {
        const fg = Color.GREEN;
        const bg = Color.TRANSPARENT;
        const icon = Icon.SUCCESS;
        const groupTile = ` ${this.successesTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`);
        }
    }

    public debug(...strings: string[]): void {
        const fg = Color.MAGENTA;
        const bg = Color.TRANSPARENT;
        const icon = Icon.DEBUG;
        const groupTile = ` ${this.debugsTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`);
        }
    }

    public assert(...strings: string[]): void {
        const fg = Color.CYAN;
        const bg = Color.TRANSPARENT;
        const icon = Icon.ASSERT;
        const groupTile = ` ${this.assertsTitle}`
        if (strings.length > 1) {
            const c = this.getColorString(fg, bg)
            console.group(c, (this.useIcons ? icon : EMPTY_STRING) + groupTile)
            const nl = this.closeByNewLine
            this.closeByNewLine = false
            strings.forEach((item) => {
                this.print(fg, bg, item)
            })
            this.closeByNewLine = nl
            console.groupEnd()
            if (nl) console.log()
        } else {
            this.print(fg, bg, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${strings[0]}`);
        }
    }

    /**
     * A generic method to create a own message with customizeble style.
     * @param message A string representing the message.
     * @param foregroundColor The color of the font. Default white.
     * @param backgroundColor The color of the background. Default tranparent.
     * @param icon The icon to prefix the message output. Default none.
     */
    public message(message: string, foregroundColor = Color.WHITE, backgroundColor = Color.TRANSPARENT, icon = Icon.NONE): void {
        this.print(foregroundColor, backgroundColor, `${(this.useIcons ? `${icon} ` : EMPTY_STRING)}${message}`);
    }

    private print(foregroundColor = Color.WHITE, backgroundColor = Color.BLACK, ...strings: string[]) {
        const color = this.getColorString(foregroundColor, backgroundColor)
        // turns objects into printable strings
        strings = strings.map((item) => {
            if (typeof item === 'object') item = JSON.stringify(item)
            return item
        })
        console.log(color, strings.join(EMPTY_STRING), Color.RESET)
        if (this.closeByNewLine) {
            console.log(EMPTY_STRING);
        }
    }

    private getColorString(foregroundColor: Color, backgroundColor?: Color): string {
        backgroundColor ?? Color.TRANSPARENT;

        return `${foregroundColor}${backgroundColor}`
    }
}