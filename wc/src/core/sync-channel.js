/**
 * CSP-safe multi-window sync via BroadcastChannel (no document.write or '*' postMessage).
 */

export class SyncChannel {
	/**
	 * @param {string} channelName
	 * @param {(message: any) => void} onMessage
	 */
	constructor(channelName, onMessage) {
		this.channelName = channelName;
		this.onMessage = onMessage;
		this.channel =
			typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(channelName) : null;

		if (this.channel) {
			this.channel.onmessage = (event) => {
				if (event?.data && typeof event.data === 'object') {
					this.onMessage?.(event.data);
				}
			};
		}
	}

	send(type, payload = {}) {
		if (!this.channel) return;
		this.channel.postMessage({
			type,
			timestamp: Date.now(),
			...payload,
		});
	}

	close() {
		if (this.channel) {
			this.channel.onmessage = null;
			this.channel.close();
			this.channel = null;
		}
	}
}
