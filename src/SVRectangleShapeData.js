export class SVRectangleShapeData extends foundry.data.RectangleShapeData {

    /** @override */
    _createControlHandles() {
        const {anchorY} = this;
        const {axisY} = this._getRays();
        const s2 = anchorY <= 0.5 ? 1 - anchorY : -anchorY;
        const controlHandles = super._createControlHandles();
        delete controlHandles.rotate;
        controlHandles.scale.position.y -= 2 * s2 * axisY.dy;
        return controlHandles;
    }

    /** @override */
    moveControlHandle(name, destination, {snap=false, unlinked=false}={}) {
        if (name !== "scale") return super.moveControlHandle(name, destination, {snap, unlinked});
        let {x, y, width, height} = this;
        const leftX = x - width / 2;
        const bottomY = y + height / 2;
        width = Math.max(destination.x - leftX, 0);
        height = Math.max(bottomY - destination.y, 0);
        y = Math.min(destination.y + height / 2, bottomY);
        this.updateSource({width, height, y});
    }
}
