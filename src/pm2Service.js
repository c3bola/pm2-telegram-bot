
const pm2 = require('pm2');

function listProcesses() {
	return new Promise((resolve, reject) => {
		pm2.connect(err => {
			if (err) return reject(err);
			pm2.list((err, list) => {
				pm2.disconnect();
				if (err) return reject(err);
				resolve(list);
			});
		});
	});
}

function restartProcess(name) {
	return new Promise((resolve, reject) => {
		pm2.connect(err => {
			if (err) return reject(err);
			pm2.restart(name, (err, proc) => {
				pm2.disconnect();
				if (err) return reject(err);
				resolve(proc);
			});
		});
	});
}

function stopProcess(name) {
	return new Promise((resolve, reject) => {
		pm2.connect(err => {
			if (err) return reject(err);
			pm2.stop(name, (err, proc) => {
				pm2.disconnect();
				if (err) return reject(err);
				resolve(proc);
			});
		});
	});
}

function startProcess(name) {
	return new Promise((resolve, reject) => {
		pm2.connect(err => {
			if (err) return reject(err);
			pm2.start(name, (err, proc) => {
				pm2.disconnect();
				if (err) return reject(err);
				resolve(proc);
			});
		});
	});
}

module.exports = { listProcesses, restartProcess, stopProcess, startProcess };
